from pydantic import BaseModel
from typing import Optional

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenPayload(BaseModel):
    sub: str = None

class TokenWithUser(BaseModel):
    access_token: str
    token_type: str
    user: dict  # User data
