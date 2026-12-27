from flask import Blueprint, request, jsonify
from database import get_db
from models.chat import ChatMessage
from services.chat_service import ChatService

bp = Blueprint('chat', __name__)

# Create one ChatService instance
chat_service = ChatService()


@bp.route('/message', methods=['POST'])
def send_message():
    try:
        data = request.get_json()

        user_id = data.get('user_id')
        text = data.get('text', '').strip()

        if not user_id or not text:
            return jsonify({
                'error': 'User ID and message are required'
            }), 400

        db = get_db()

        # Get previous conversation
        previous_messages = ChatMessage.find_by_user(db, user_id)

        # Save user message
        ChatMessage.create(db, user_id, 'user', text)

        # Generate AI response
        response_text = chat_service.generate_response(
            text,
            previous_messages
        )

        # Save assistant message
        ChatMessage.create(
            db,
            user_id,
            'assistant',
            response_text
        )

        return jsonify({
            'message': 'Message sent successfully',
            'response': response_text
        }), 200

    except Exception as e:
        print("Chat error:", e)

        return jsonify({
            'error': 'Unable to generate response',
            'details': str(e)
        }), 500


@bp.route('/history/<user_id>', methods=['GET'])
def get_chat_history(user_id):
    db = get_db()

    messages = ChatMessage.find_by_user(user_id)

    return jsonify({
        'messages': [
            ChatMessage.to_dict(m)
            for m in messages
        ]
    }), 200


@bp.route('/clear/<user_id>', methods=['DELETE'])
def clear_chat_history(user_id):
    db = get_db()

    deleted_count = ChatMessage.delete_by_user(user_id)

    return jsonify({
        'message': f'{deleted_count} messages deleted'
    }), 200