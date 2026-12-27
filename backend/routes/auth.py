# from flask import Blueprint, request, jsonify
# from database import get_db
# from models.user import User

# bp = Blueprint('auth', __name__)

# @bp.route('/register', methods=['POST'])
# def register():
#     data = request.get_json()
    
#     name = data.get('name', '').strip()
#     email = data.get('email', '').strip()
#     password = data.get('password', '')
    
#     if not name or not email or not password:
#         return jsonify({'error': 'Name, email, and password are required'}), 400
    
#     if len(password) < 6:
#         return jsonify({'error': 'Password must be at least 6 characters'}), 400
    
#     db = get_db()
#     user, error = User.create(db, name, email, password)
    
#     if error:
#         return jsonify({'error': error}), 400
    
#     return jsonify({
#         'message': 'User created successfully',
#         'user': User.to_dict(user)
#     }), 201

# @bp.route('/login', methods=['POST'])
# def login():
#     data = request.get_json()
    
#     email = data.get('email', '').strip()
#     password = data.get('password', '')
    
#     if not email or not password:
#         return jsonify({'error': 'Email and password are required'}), 400
    
#     db = get_db()
#     user = User.find_by_email(db, email)
    
#     if not user or not User.verify_password(user, password):
#         return jsonify({'error': 'Invalid email or password'}), 401
    
#     return jsonify({
#         'message': 'Login successful',
#         'user': User.to_dict(user)
#     }), 200



from flask import Blueprint, request, jsonify
from database import get_db
from models.user import User
import re

bp = Blueprint('auth', __name__)

@bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()

    name = data.get('name', '').strip()
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')

    # Check required fields
    if not name or not email or not password:
        return jsonify({'error': 'Name, email, and password are required'}), 400

    # Validate email format
    if not re.match(r'^[\w.+-]+@[\w-]+\.[\w.-]+$', email):
        return jsonify({'error': 'Please enter a valid email address'}), 400

    # Validate password length
    if len(password) < 6:
        return jsonify({'error': 'Password must be at least 6 characters'}), 400

    # Validate password strength
    if not re.search(r'[A-Z]', password):
        return jsonify({'error': 'Password must contain at least one uppercase letter'}), 400

    if not re.search(r'[a-z]', password):
        return jsonify({'error': 'Password must contain at least one lowercase letter'}), 400

    if not re.search(r'[0-9]', password):
        return jsonify({'error': 'Password must contain at least one number'}), 400

    if not re.search(r'[^A-Za-z0-9]', password):
        return jsonify({'error': 'Password must contain at least one special character'}), 400

    db = get_db()
    collection = User.collection(db)

    # Check whether username already exists
    existing_name = collection.find_one({
        'name': {'$regex': f'^{re.escape(name)}$', '$options': 'i'}
    })

    if existing_name:
        return jsonify({'error': 'Username already exists'}), 400

    # Check whether email already exists
    existing_email = User.find_by_email(db, email)

    if existing_email:
        return jsonify({'error': 'Email already exists'}), 400

    user, error = User.create(db, name, email, password)

    if error:
        return jsonify({'error': error}), 400

    return jsonify({
        'message': 'User created successfully',
        'user': User.to_dict(user)
    }), 201


@bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    email = data.get('email', '').strip().lower()
    password = data.get('password', '')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    db = get_db()
    user = User.find_by_email(db, email)

    if not user or not User.verify_password(user, password):
        return jsonify({'error': 'Invalid email or password'}), 401

    return jsonify({
        'message': 'Login successful',
        'user': User.to_dict(user)
    }), 200


