from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import or_
from typing import List
from db.schemas import Product, PaginatedResponse
from db.database import get_db
import db.models as models
from api.deps import get_current_user, admin_required

router = APIRouter(
    prefix="/products",
    tags=["products"]
)

@router.get("/", response_model=PaginatedResponse)
async def get_all_products(skip: int = Query(0, ge=0), # default = 0
                     limit: int = Query(10, gt=0), # default = 10
                     search: str | None = Query(None, description="Search by name or description"),
                     db: Session = Depends(get_db),
                     current_user: models.User = Depends(get_current_user)):
    query = db.query(models.Product)

    if search:
        query = query.filter(
            or_(
                models.Product.name.ilike(f"%{search}%"),
                models.Product.description.ilike(f"%{search}%"),
            )
        )
    
    total = query.count()
    products = query.offset(skip).limit(limit).all()
    return PaginatedResponse(total=total, skip=skip, limit=limit, data=products)

@router.get("/{id}")
async def get_product_by_id(id: int, db: Session = Depends(get_db),
                      current_user: models.User = Depends(get_current_user)):
    product = db.query(models.Product).filter(models.Product.id == id).first()
    if product:
        return product
    raise HTTPException(status_code=404, detail="Product not found")


@router.post("/", status_code=status.HTTP_201_CREATED)
async def add_product(product: Product, db: Session = Depends(get_db),
                current_user: models.User = Depends(admin_required)): # Admin only
    db_product = models.Product(**product.model_dump(exclude_unset=True, exclude={"id"}))
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return {"message": "Product created successfully", "product": db_product}


@router.put("/{id}")
async def update_product_by_id(id: int, product: Product, db: Session = Depends(get_db),
                         current_user: models.User = Depends(admin_required)): # Admin only
    db_product = db.query(models.Product).filter(models.Product.id == id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    db_product.name = product.name
    db_product.description = product.description
    db_product.price = product.price
    db_product.quantity = product.quantity
    db.commit()
    db.refresh(db_product)
    return {"message": "Product updated successfully", "product": db_product}


@router.delete("/{id}")
async def delete_product_by_id(id: int, db: Session = Depends(get_db),
                         current_user: models.User = Depends(admin_required)): # Admin only
    db_product = db.query(models.Product).filter(models.Product.id == id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    db.delete(db_product)
    db.commit()
    return {"message": "Product deleted successfully"}
