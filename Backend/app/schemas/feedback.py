from typing import Optional
from datetime import datetime
from pydantic import BaseModel

class FeedbackBase(BaseModel):
    technical_score: float
    communication_score: float
    recommendation: str
    comments: Optional[str] = None

class FeedbackCreate(FeedbackBase):
    interview_id: int

class FeedbackUpdate(BaseModel):
    technical_score: Optional[float] = None
    communication_score: Optional[float] = None
    recommendation: Optional[str] = None
    comments: Optional[str] = None

class FeedbackInDBBase(FeedbackBase):
    id: int
    interview_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class Feedback(FeedbackInDBBase):
    pass
