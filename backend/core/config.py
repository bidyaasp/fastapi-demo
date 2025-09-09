from decouple import config

# 🔐 Security settings
# to get a string like this run:
# openssl rand -hex 32
SECRET_KEY = config("SECRET_KEY")
ALGORITHM = config("ALGORITHM")
ACCESS_TOKEN_EXPIRE_MINUTES = config("ACCESS_TOKEN_EXPIRE_MINUTES", cast=int, default=30)

# Database settings
# MySQL connection URL: "mysql+mysqlconnector://<user>:<password>@<host>/<dbname>"
DATABASE_URL = "mysql+mysqlconnector://root:ganapati%409297@localhost:3306/product_management_db"

# 🌐 Project settings
PROJECT_NAME = config("PROJECT_NAME", default="FastAPI With React")
DEBUG = config("DEBUG", cast=bool, default=True)