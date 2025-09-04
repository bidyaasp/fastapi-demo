from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine

# MySQL connection URL: "mysql+mysqlconnector://<user>:<password>@<host>/<dbname>"
DATABASE_URL = "mysql+mysqlconnector://root:ganapati%409297@localhost:3306/product_management_db"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

