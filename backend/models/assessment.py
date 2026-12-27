from datetime import datetime
from bson import ObjectId

class Assessment:
    @staticmethod
    def collection(db):
        return db.assessments
    
    @staticmethod
    def create(db, user_id, responses, score, indicators):
        collection = Assessment.collection(db)
        
        assessment = {
            'user_id': ObjectId(user_id),
            'responses': responses,
            'score': score,
            'indicators': indicators,
            'created_at': datetime.utcnow()
        }
        
        result = collection.insert_one(assessment)
        assessment['_id'] = result.inserted_id
        return assessment
    
    @staticmethod
    def find_by_user(db, user_id, limit=10):
        collection = Assessment.collection(db)
        return list(collection.find({'user_id': ObjectId(user_id)}).sort('created_at', -1).limit(limit))
    
    @staticmethod
    def find_by_id(db, assessment_id):
        collection = Assessment.collection(db)
        return collection.find_one({'_id': ObjectId(assessment_id)})
    
    @staticmethod
    def to_dict(assessment):
        return {
            '_id': str(assessment['_id']),
            'user_id': str(assessment['user_id']),
            'responses': assessment['responses'],
            'score': assessment['score'],
            'indicators': assessment['indicators'],
            'created_at': assessment['created_at'].isoformat() if 'created_at' in assessment else None
        }
