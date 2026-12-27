from datetime import datetime
from bson import ObjectId

class ChatMessage:
    @staticmethod
    def collection(db):
        return db.chat_messages
    
    @staticmethod
    def create(db, user_id, role, text):
        collection = ChatMessage.collection(db)
        
        message = {
            'user_id': ObjectId(user_id),
            'role': role,  # 'user' or 'assistant'
            'text': text,
            'created_at': datetime.utcnow()
        }
        
        result = collection.insert_one(message)
        message['_id'] = result.inserted_id
        return message
    
    @staticmethod
    def find_by_user(db, user_id, limit=50):
        collection = ChatMessage.collection(db)
        return list(collection.find({'user_id': ObjectId(user_id)}).sort('created_at', 1).limit(limit))
    
    @staticmethod
    def delete_by_user(db, user_id):
        collection = ChatMessage.collection(db)
        result = collection.delete_many({'user_id': ObjectId(user_id)})
        return result.deleted_count
    
    @staticmethod
    def to_dict(message):
        return {
            '_id': str(message['_id']),
            'user_id': str(message['user_id']),
            'role': message['role'],
            'text': message['text'],
            'created_at': message['created_at'].isoformat() if 'created_at' in message else None
        }
