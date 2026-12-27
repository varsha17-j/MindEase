import os
import random
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()


class ChatService:

    DEFAULT_RESPONSES = [
        "I'm here to listen. Could you tell me a little more about what's on your mind?",
        "I understand. Tell me a little more so I can better support you.",
        "Thank you for sharing that with me. What would feel most helpful right now?"
    ]

    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            print("GEMINI_API_KEY not configured")
            self.use_ai = False
            return

        try:
            self.client = genai.Client(api_key=api_key)
            self.use_ai = True
            print("Gemini AI initialized successfully")

        except Exception as e:
            print("Failed to initialize Gemini:", e)
            self.use_ai = False

    def generate_response(self, user_message, previous_messages=None):

        if not user_message or not user_message.strip():
            return "I'm here to listen. How are you feeling today?"

        if not self.use_ai:
            return self._fallback_response(user_message)

        try:
            return self._generate_ai_response(
                user_message,
                previous_messages
            )

        except Exception as e:
            print("====================================")
            print("GEMINI API ERROR:")
            print(repr(e))
            print("====================================")

            return self._fallback_response(user_message)

    def _generate_ai_response(self, user_message, previous_messages=None):

        history = []

        # Convert MongoDB chat history into Gemini conversation format
        if previous_messages:

            for message in previous_messages[-20:]:

                text = message.get("text", "").strip()

                if not text:
                    continue

                role = message.get("role")

                if role == "user":

                    history.append(
                        types.Content(
                            role="user",
                            parts=[
                                types.Part.from_text(text=text)
                            ]
                        )
                    )

                elif role == "assistant":

                    history.append(
                        types.Content(
                            role="model",
                            parts=[
                                types.Part.from_text(text=text)
                            ]
                        )
                    )

        # System instructions
        system_instruction = """
You are MindEase, a supportive AI mental wellness companion.

Your most important responsibility is to understand the user's
actual question and maintain context throughout the conversation.

Rules:

- Always answer the CURRENT user's message directly.
- Use previous conversation messages when they are relevant.
- Understand references such as "it", "that", "this", "they", and
  "what should I do?" using the previous conversation.
- Never give a random generic response when the user's question
  has a clear meaning.
- If the user asks about studying, exams, relationships, sleep,
  stress, anxiety, motivation, loneliness, anger, sadness, or
  another topic, respond specifically to that topic.
- Give practical suggestions when appropriate.
- Be warm, supportive, and conversational.
- Keep responses reasonably concise.
- Ask a follow-up question when it naturally helps.
- Do not diagnose medical or mental health conditions.
- Do not claim to be a doctor, therapist, or human.
- If the user expresses immediate danger or intent to harm
  themselves, encourage them to contact emergency services,
  a trusted person, or an appropriate crisis service.
"""

        try:

            chat = self.client.chats.create(
                model="gemini-3.6-flash",
                history=history,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction
                )
            )

            response = chat.send_message(
                message=user_message
            )

            if response and response.text:
                return response.text.strip()

            return (
                "I'm here with you. Could you tell me a little more "
                "about what's on your mind?"
            )

        except Exception as e:
            print("Gemini generation error:", repr(e))
            raise e

    def _fallback_response(self, user_message):

        text = user_message.lower().strip()

        # Only use meaningful multi-word topics.
        # Avoid dangerous single-word matches such as "can", "not",
        # "will", "want", etc.

        if any(word in text for word in [
            "exam",
            "exams",
            "study",
            "studying",
            "assignment",
            "college",
            "test"
        ]):
            return (
                "It sounds like your studies are weighing on you. "
                "Try breaking your work into one small task at a time "
                "instead of thinking about everything at once. "
                "What do you need to finish first?"
            )

        if any(word in text for word in [
            "stressed",
            "stress",
            "overwhelmed"
        ]):
            return (
                "It sounds like you're carrying a lot right now. "
                "Take a slow breath and focus on one thing you can "
                "deal with at this moment. What's causing the most "
                "stress right now?"
            )

        if any(word in text for word in [
            "anxious",
            "anxiety",
            "panic",
            "worried",
            "worry"
        ]):
            return (
                "It sounds like your thoughts may be feeling difficult "
                "to manage right now. Try slowing your breathing and "
                "focusing on what is happening in the present moment. "
                "What is making you feel most anxious?"
            )

        if any(word in text for word in [
            "sad",
            "sadness",
            "unhappy",
            "crying"
        ]):
            return (
                "I'm sorry you're going through a difficult moment. "
                "You don't have to explain everything at once. "
                "Would you like to tell me what happened?"
            )

        if any(word in text for word in [
            "lonely",
            "alone"
        ]):
            return (
                "Feeling lonely can be really difficult. "
                "You don't have to keep everything to yourself. "
                "Is there someone you feel comfortable talking to?"
            )

        if any(word in text for word in [
            "sleep",
            "insomnia",
            "can't sleep",
            "cannot sleep"
        ]):
            return (
                "Trouble sleeping can make everything feel harder. "
                "Try keeping your environment calm and putting away "
                "your phone for a little while before bed. "
                "What's making it difficult to sleep?"
            )

        if any(word in text for word in [
            "angry",
            "anger",
            "furious"
        ]):
            return (
                "It sounds like something has really upset you. "
                "Taking a little space before reacting can help. "
                "Do you want to tell me what happened?"
            )

        if any(word in text for word in [
            "motivation",
            "motivated",
            "lazy"
        ]):
            return (
                "When motivation is low, starting with something tiny "
                "can make things easier. Choose one task that would "
                "take only a few minutes and start there."
            )

        if any(word in text for word in [
            "hello",
            "hi",
            "hey"
        ]):
            return (
                "Hi! I'm here to listen. What's on your mind today?"
            )

        return random.choice(self.DEFAULT_RESPONSES)