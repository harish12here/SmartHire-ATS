from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.api import deps
from app.models.user import User
from app.models.job import Job
from app.schemas.job import Job as JobSchema, JobCreate, JobUpdate

router = APIRouter()

@router.get("/", response_model=List[JobSchema])
async def read_jobs(
    db: AsyncSession = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """
    Retrieve jobs.
    """
    result = await db.execute(select(Job).offset(skip).limit(limit))
    jobs = result.scalars().all()
    return jobs

@router.post("/", response_model=JobSchema)
async def create_job(
    *,
    db: AsyncSession = Depends(deps.get_db),
    job_in: JobCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create new job.
    """
    job = Job(**job_in.dict(), created_by_id=current_user.id)
    db.add(job)
    await db.commit()
    await db.refresh(job)
    return job

@router.get("/{job_id}", response_model=JobSchema)
async def read_job(
    *,
    db: AsyncSession = Depends(deps.get_db),
    job_id: int,
) -> Any:
    """
    Get job by ID.
    """
    result = await db.execute(select(Job).where(Job.id == job_id))
    job = result.scalars().first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@router.put("/{job_id}", response_model=JobSchema)
async def update_job(
    *,
    db: AsyncSession = Depends(deps.get_db),
    job_id: int,
    job_in: JobUpdate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update a job.
    """
    result = await db.execute(select(Job).where(Job.id == job_id))
    job = result.scalars().first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    update_data = job_in.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(job, field, value)
        
    await db.commit()
    await db.refresh(job)
    return job
