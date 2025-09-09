from pydantic import BaseModel
from typing import Optional, List

class Product(BaseModel):
    id: Optional[int] = None  # ✅ Optional for input, included for output
    name: str
    description: str
    price: float
    quantity: int

    class Config:
        from_attributes = True   # 🔑 tells Pydantic to accept SQLAlchemy objects

class PaginatedResponse(BaseModel):
    total: int
    skip: int
    limit: int
    data: List[Product]

class User(BaseModel):
    id: Optional[int] = None  # ✅ Optional for input, included for output
    name: str
    email: str
    password: str
    role_id: Optional[int] = None  # ✅ store foreign key here

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None

class Role(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    role: Role    # nested role object

    class Config:
        from_attributes = True

class Login(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str | None = None

class TokenData(BaseModel):
    email: str | None = None

class ChangePasswordRequest(BaseModel):
    old_password: str
    new_password: str