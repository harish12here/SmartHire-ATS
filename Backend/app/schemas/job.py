from typing import Optional
from datetime import datetime
from pydantic import BaseModel
from app.models.job import JobStatus

class JobBase(BaseModel):
    title: str
    description: str
    department: Optional[str] = None
    location: Optional[str] = None
    salary_min: Optional[float] = None
    salary_max: Optional[float] = None
    status: JobStatus = JobStatus.DRAFT

class JobCreate(JobBase):
    pass

class JobUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    department: Optional[str] = None
    location: Optional[str] = None
    salary_min: Optional[float] = None
    salary_max: Optional[float] = None
    status: Optional[JobStatus] = None

class JobInDBBase(JobBase):
    id: int
    created_by_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class Job(JobInDBBase):
    pass
