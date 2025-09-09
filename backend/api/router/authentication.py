from fastapi import APIRouter, Depends, HTTPException, Query, status
from db.schemas import Login, Token
from sqlalchemy.orm import Session
from db.database import get_db
import db.models as models
from security.jwt_handler import verify_password, create_access_token
from fastapi.security import OAuth2PasswordRequestForm

router = APIRouter(
    tags=["Authentication"]
)

@router.post("/login", response_model= Token)
async def login(request:Login, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == request.username).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid Credentials!")
    
    if not verify_password(request.password, user.password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect Password!")

    # generate and return a JWT token
    access_token = create_access_token(data={"sub": user.email})
    return Token(access_token=access_token, token_type="bearer", role=user.role.name)

@router.post("/login_with_form", response_model= Token)
async def login(request:OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == request.username).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid Credentials!")
    
    if not verify_password(request.password, user.password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect Password!")

    # generate and return a JWT token
    access_token = create_access_token(data={"sub": user.email})
    return Token(access_token=access_token, token_type="bearer")

