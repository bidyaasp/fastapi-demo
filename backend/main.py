from fastapi import FastAPI
from db.database import engine
import db.models as models
from api.router import authentication, product, user
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS for React dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create all tables
models.Base.metadata.create_all(bind=engine)

# Register Routers
app.include_router(authentication.router)
app.include_router(product.router)
app.include_router(user.router)

@app.get("/")
def greet():
    return "Welcome to FastAPI"

