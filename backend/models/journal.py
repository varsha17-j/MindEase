from datetime import datetime
from bson import ObjectId

class JournalEntry:
    @staticmethod
    def collection(db):
        return db.journal_entries
    
    @staticmethod
    def create(db, user_id, text, mood):
        collection = JournalEntry.collection(db)
        
        entry = {
            'user_id': ObjectId(user_id),
            'text': text,
            'mood': mood,
            'created_at': datetime.utcnow()
        }
        
        result = collection.insert_one(entry)
        entry['_id'] = result.inserted_id
        return entry
    
    @staticmethod
    def find_by_user(db, user_id, limit=50):
        collection = JournalEntry.collection(db)
        return list(collection.find({'user_id': ObjectId(user_id)}).sort('created_at', -1).limit(limit))
    
    @staticmethod
    def find_by_id(db, entry_id):
        collection = JournalEntry.collection(db)
        return collection.find_one({'_id': ObjectId(entry_id)})
    
    @staticmethod
    def delete_by_user(db, user_id):
        collection = JournalEntry.collection(db)
        result = collection.delete_many({'user_id': ObjectId(user_id)})
        return result.deleted_count
    
    @staticmethod
    def to_dict(entry):
        return {
            '_id': str(entry['_id']),
            'user_id': str(entry['user_id']),
            'text': entry['text'],
            'mood': entry['mood'],
            'created_at': entry['created_at'].isoformat() if 'created_at' in entry else None
        }
