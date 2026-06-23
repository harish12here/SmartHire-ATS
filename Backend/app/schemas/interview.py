from typing import Optional
from datetime import datetime
from pydantic import BaseModel
from app.models.interview import InterviewStatus

class InterviewBase(BaseModel):
    candidate_id: int
    interviewer_id: int
    scheduled_at: datetime
    status: InterviewStatus = InterviewStatus.SCHEDULED

class InterviewCreate(InterviewBase):
    pass

class InterviewUpdate(BaseModel):
    candidate_id: Optional[int] = None
    interviewer_id: Optional[int] = None
    scheduled_at: Optional[datetime] = None
    status: Optional[InterviewStatus] = None

class InterviewInDBBase(InterviewBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class Interview(InterviewInDBBase):
    pass
