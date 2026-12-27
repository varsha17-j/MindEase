import os
from flask import Flask
from pymongo import MongoClient
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()
# MongoDB connection
client = MongoClient("mongodb://localhost:27017/")
db = client["mindease"]

app = Flask(__name__)
app.secret_key = os.getenv('FLASK_SECRET_KEY', 'dev-secret-key-change-in-production')

# Configure CORS for React Vite frontend
CORS(app, resources={
    r"/api/*": {
        "origins": "*",
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})

@app.route('/api/health', methods=['GET'])
def health_check():
    return {'status': 'healthy', 'message': 'MindEase API is running'}
@app.route('/api/test-db', methods=['GET'])
def test_db():
    try:
        collections = db.list_collection_names()
        return {
            'status': 'success',
            'message': 'MongoDB connected successfully',
            'database': 'mindease',
            'collections': collections
        }
    except Exception as e:
        return {
            'status': 'error',
            'message': str(e)
        }, 500


# Import and register blueprints after app is defined
from routes import auth, assessment, chat, wellness
app.register_blueprint(auth.bp, url_prefix='/api/auth')
app.register_blueprint(assessment.bp, url_prefix='/api/assessment')
app.register_blueprint(chat.bp, url_prefix='/api/chat')
app.register_blueprint(wellness.bp, url_prefix='/api')

if __name__ == '__main__':
    port = int(os.getenv('FLASK_PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
