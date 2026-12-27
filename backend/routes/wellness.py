from flask import Blueprint, request, jsonify
from database import get_db
from models.user import User
from models.journal import JournalEntry

bp = Blueprint('wellness', __name__)

@bp.route('/user/<user_id>', methods=['GET'])
def get_user(user_id):
    db = get_db()
    user = User.find_by_id(db, user_id)
    
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    return jsonify({
        'user': User.to_dict(user)
    }), 200

@bp.route('/user/<user_id>', methods=['PUT'])
def update_user(user_id):
    data = request.get_json()
    
    name = data.get('name', '').strip()
    email = data.get('email', '').strip()
    
    if not name and not email:
        return jsonify({'error': 'At least one field to update is required'}), 400
    
    db = get_db()
    updates = {}
    if name:
        updates['name'] = name
    if email:
        updates['email'] = email
    
    success = User.update(db, user_id, updates)
    
    if not success:
        return jsonify({'error': 'Failed to update user'}), 400
    
    user = User.find_by_id(db, user_id)
    return jsonify({
        'message': 'User updated successfully',
        'user': User.to_dict(user)
    }), 200

@bp.route('/user/<user_id>/password', methods=['PUT'])
def change_password(user_id):
    data = request.get_json()
    
    current_password = data.get('current_password', '')
    new_password = data.get('new_password', '')
    
    if not current_password or not new_password:
        return jsonify({'error': 'Current and new password are required'}), 400
    
    if len(new_password) < 6:
        return jsonify({'error': 'New password must be at least 6 characters'}), 400
    
    db = get_db()
    user = User.find_by_id(db, user_id)
    
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    if not User.verify_password(user, current_password):
        return jsonify({'error': 'Current password is incorrect'}), 401
    
    import bcrypt
    hashed_password = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt())
    User.update(db, user_id, {'password': hashed_password})
    
    return jsonify({
        'message': 'Password changed successfully'
    }), 200

@bp.route('/journal', methods=['POST'])
def create_journal_entry():
    data = request.get_json()
    
    user_id = data.get('user_id')
    text = data.get('text', '').strip()
    mood = data.get('mood', '').strip()
    
    if not user_id or not text:
        return jsonify({'error': 'User ID and text are required'}), 400
    
    db = get_db()
    entry = JournalEntry.create(db, user_id, text, mood)
    
    return jsonify({
        'message': 'Journal entry saved successfully',
        'entry': JournalEntry.to_dict(entry)
    }), 201

@bp.route('/journal/<user_id>', methods=['GET'])
def get_journal_entries(user_id):
    db = get_db()
    entries = JournalEntry.find_by_user(db, user_id)
    
    return jsonify({
        'entries': [JournalEntry.to_dict(e) for e in entries]
    }), 200
