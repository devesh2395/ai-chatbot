from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from groq import Groq
from app.config import GROQ_API_KEY

import logging

# -----------------------------------
# Logging
# -----------------------------------

logging.basicConfig(level=logging.INFO)

logger = logging.getLogger(__name__)

# -----------------------------------
# FastAPI App
# -----------------------------------

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------------
# Groq Client
# -----------------------------------

client = Groq(api_key=GROQ_API_KEY)

# -----------------------------------
# Request Models
# -----------------------------------

class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: list[Message]


# -----------------------------------
# Routes
# -----------------------------------

@app.get("/")
def root():
    return {
        "message": "AI Chatbot Backend Running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.post("/chat")
def chat(request: ChatRequest):

    logger.info(
        f"Received chat request with {len(request.messages)} messages"
    )

    try:

        # Prevent excessively large requests
        if len(request.messages) > 50:
            raise HTTPException(
                status_code=400,
                detail="Conversation too long. Please start a new chat."
            )

        # System Prompt
        messages = [
            {
                "role": "system",
                "content": """
You are a helpful AI assistant.

Provide concise, accurate, and professional answers.

Format code properly when programming questions are asked.

If you are uncertain, say so rather than inventing information.
"""
            }
        ]

        # Keep only recent conversation context
        for msg in request.messages[-10:]:
            messages.append(
                {
                    "role": msg.role,
                    "content": msg.content
                }
            )

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=messages,
            temperature=0.7,
            max_tokens=1024,
        )

        return {
            "bot_response":
            response.choices[0].message.content
        }

    except HTTPException:
        raise

    except Exception as e:

        logger.error(
            f"Groq Error: {str(e)}"
        )

        raise HTTPException(
            status_code=500,
            detail="Failed to generate AI response."
        )