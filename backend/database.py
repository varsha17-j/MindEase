from pymongo import MongoClient

# Use the same connection as app.py
client = MongoClient("mongodb://localhost:27017/")
db = client["mindease"]

def get_db():
    return db
