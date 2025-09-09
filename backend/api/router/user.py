from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import List
from db.schemas import User, UserResponse, ChangePasswordRequest, UserUpdate
from db.database import get_db
from security.jwt_handler import hash_password, verify_password
import db.models as models
from api.deps import admin_required, get_current_user

router = APIRouter(
    prefix="/users",
    tags=["users"]
)

@router.get("/", response_model=List[UserResponse])
async def get_all_users(db: Session = Depends(get_db),
                  current_user: User = Depends(admin_required)): # Admin only
    return db.query(models.User).join(models.Role).filter(models.Role.name == "user").all()

@router.get("/{user_id}", response_model=UserResponse)
async def get_user_by_id(user_id: str, db: Session = Depends(get_db)):
    # Try integer lookup first
    user = None
    if user_id.isdigit():
        user = db.query(models.User).filter(models.User.id == int(user_id)).first()
    else:
        user = db.query(models.User).filter(models.User.email == user_id).first()

    if user:
        return user

    raise HTTPException(status_code=404, detail="User not found")

@router.post("/", response_model=UserResponse, status_code=status.HTTP_201_CREATED, tags=["users"])
async def create_user(user: User, db: Session = Depends(get_db)):
    # Check if email already exists
    existing_user = db.query(models.User).filter(models.User.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    role = db.query(models.Role).filter(models.Role.name == 'user').first()
    if not role:
        raise HTTPException(status_code=400, detail="Role not found")

    # Hash the password before saving
    hashed_pw = hash_password(user.password)
    #db_user = database_models.User(**user.model_dump(exclude_unset=True, exclude={"id"}))
    db_user = models.User(
        name=user.name,
        email=user.email,
        password=hashed_pw,
        role_id=role.id   # store the relation
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return db_user   # FastAPI will auto-convert using UserResponse

@router.patch("/{user_id}", response_model=UserResponse)
async def update_user(user_id: int, user: UserUpdate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    if user.name is not None:
        db_user.name = user.name
    if user.email is not None:
        db_user.email = user.email

    db.commit()
    db.refresh(db_user)
    return db_user

@router.delete("/{user_id}")
async def delete_user(user_id: int, db: Session = Depends(get_db),
                current_user: User = Depends(admin_required)):
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    db.delete(db_user)
    db.commit()
    return {"message": "User deleted successfully"}

@router.put("/change-password")
async def change_password(payload: ChangePasswordRequest, 
                          db: Session = Depends(get_db),
                          current_user: User = Depends(get_current_user)):
    user = db.query(models.User).filter(models.User.id == current_user.id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # verify old password
    if not verify_password(payload.old_password, user.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Old password is incorrect"
        )

    # update new password
    user.password = hash_password(payload.new_password)
    db.commit()
    return {"message": "Password updated successfully"}