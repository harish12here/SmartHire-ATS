from typing import Optional
from datetime import datetime
from pydantic import BaseModel, EmailStr
from app.models.candidate import CandidateStatus

class CandidateBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: Optional[str] = None
    skills: Optional[str] = None
    experience: Optional[int] = None
    resume_url: Optional[str] = None
    status: CandidateStatus = CandidateStatus.APPLIED

class CandidateCreate(CandidateBase):
    pass

class CandidateUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    skills: Optional[str] = None
    experience: Optional[int] = None
    resume_url: Optional[str] = None
    status: Optional[CandidateStatus] = None

class CandidateInDBBase(CandidateBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class Candidate(CandidateInDBBase):
    pass
