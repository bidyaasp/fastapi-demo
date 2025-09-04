from pydantic import BaseModel
from typing import Optional

class Product(BaseModel):
    id: Optional[int] = None  # ✅ Optional for input, included for output
    name: str
    description: str
    price: float
    quantity: int