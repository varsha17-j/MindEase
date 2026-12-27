from flask import Blueprint, request, jsonify
from database import get_db
from models.assessment import Assessment
from services.assessment_service import AssessmentService

bp = Blueprint('assessment', __name__)

@bp.route('/submit', methods=['POST'])
def submit_assessment():
    data = request.get_json()
    
    user_id = data.get('user_id')
    responses = data.get('responses', [])
    
    if not user_id or not responses:
        return jsonify({'error': 'User ID and responses are required'}), 400
    
    db = get_db()
    
    # Calculate score and indicators using service
    score, indicators = AssessmentService.calculate_results(responses)
    
    # Save assessment
    assessment = Assessment.create(db, user_id, responses, score, indicators)
    
    return jsonify({
        'message': 'Assessment saved successfully',
        'assessment': Assessment.to_dict(assessment)
    }), 201

@bp.route('/history/<user_id>', methods=['GET'])
def get_assessment_history(user_id):
    db = get_db()
    assessments = Assessment.find_by_user(db, user_id)
    
    return jsonify({
        'assessments': [Assessment.to_dict(a) for a in assessments]
    }), 200
