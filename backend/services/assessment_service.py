class AssessmentService:
    @staticmethod
    def calculate_results(responses):
        """
        Calculate wellness score and indicators based on assessment responses.
        Responses are expected to be an array of answer indices (0-3).
        0 = Not at all, 1 = Several days, 2 = More than half the days, 3 = Nearly every day
        """
        if not responses:
            return 0, {}
        
        # Calculate total score (sum of response values)
        total_score = sum(responses)
        max_possible = len(responses) * 3
        normalized_score = (total_score / max_possible) * 100 if max_possible > 0 else 0
        
        # Determine indicators based on responses
        indicators = {
            'rest': AssessmentService._determine_rest_level(responses),
            'stress': AssessmentService._determine_stress_level(responses),
            'support': AssessmentService._determine_support_level(responses)
        }
        
        return normalized_score, indicators
    
    @staticmethod
    def _determine_rest_level(responses):
        """Determine rest level based on responses"""
        # Question 2 (index 1) is about rest: "How often have you found it hard to switch off and rest?"
        if len(responses) > 1:
            rest_response = responses[1]
            if rest_response <= 1:
                return 'Good'
            elif rest_response == 2:
                return 'Needs attention'
            else:
                return 'Needs care'
        return 'Unknown'
    
    @staticmethod
    def _determine_stress_level(responses):
        """Determine stress level based on responses"""
        # Question 1 (index 0) is about anxiety: "Over the last two weeks, how often have you felt nervous or anxious?"
        if len(responses) > 0:
            stress_response = responses[0]
            if stress_response <= 1:
                return 'Low'
            elif stress_response == 2:
                return 'Moderate'
            else:
                return 'High'
        return 'Unknown'
    
    @staticmethod
    def _determine_support_level(responses):
        """Determine support level based on responses"""
        # Question 4 (index 3) is about support: "How supported have you felt by the people around you?"
        if len(responses) > 3:
            support_response = responses[3]
            # Reverse scoring for support question (higher is better)
            if support_response >= 2:
                return 'Helpful'
            elif support_response == 1:
                return 'Moderate'
            else:
                return 'Needs improvement'
        return 'Unknown'
