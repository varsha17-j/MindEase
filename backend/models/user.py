from datetime import datetime
from bson import ObjectId
import bcrypt

class User:
    @staticmethod
    def collection(db):
        return db.users
    
    @staticmethod
    def create(db, name, email, password):
        collection = User.collection(db)
        
        # Check if user already exists
        if collection.find_one({'email': email}):
            return None, 'User already exists'
        
        # Hash password
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        
        user = {
            'name': name,
            'email': email,
            'password': hashed_password,
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        result = collection.insert_one(user)
        user['_id'] = result.inserted_id
        return user, None
    
    @staticmethod
    def find_by_email(db, email):
        collection = User.collection(db)
        return collection.find_one({'email': email})
    
    @staticmethod
    def find_by_id(db, user_id):
        collection = User.collection(db)
        return collection.find_one({'_id': ObjectId(user_id)})
    
    @staticmethod
    def verify_password(user, password):
        return bcrypt.checkpw(password.encode('utf-8'), user['password'])
    
    @staticmethod
    def update(db, user_id, updates):
        collection = User.collection(db)
        updates['updated_at'] = datetime.utcnow()
        result = collection.update_one(
            {'_id': ObjectId(user_id)},
            {'$set': updates}
        )
        return result.modified_count > 0
    
    @staticmethod
    def to_dict(user):
        return {
            '_id': str(user['_id']),
            'name': user['name'],
            'email': user['email'],
            'created_at': user['created_at'].isoformat() if 'created_at' in user else None
        }
