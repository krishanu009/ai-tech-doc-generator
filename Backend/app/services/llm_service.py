from openai import OpenAI

from app.core.config import settings


class LLMService:
    def __init__(self):
        self.client = OpenAI(
            api_key=settings.GEMINI_API_KEY,
            base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
        )
    def generate(self, prompt: str,role ="user" ):
        response = self.client.chat.completions.create(
            model="gemini-2.5-flash",
            messages=[
                {
                    "role":role,
                    "content": prompt
                }
            ]
        )

        return response.choices[0].message.content
    

llm_service = LLMService()
