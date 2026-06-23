from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.api import deps
from app.models.user import User
from app.models.interview import Interview
from app.models.feedback import Feedback
from app.schemas.interview import Interview as InterviewSchema, InterviewCreate, InterviewUpdate
from app.schemas.feedback import Feedback as FeedbackSchema, FeedbackCreate

router = APIRouter()

@router.get("/", response_model=List[InterviewSchema])
async def read_interviews(
    db: AsyncSession = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Retrieve interviews.
    """
    result = await db.execute(select(Interview).offset(skip).limit(limit))
    interviews = result.scalars().all()
    return interviews

@router.post("/", response_model=InterviewSchema)
async def create_interview(
    *,
    db: AsyncSession = Depends(deps.get_db),
    interview_in: InterviewCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Schedule an interview.
    """
    interview = Interview(**interview_in.dict())
    db.add(interview)
    await db.commit()
    await db.refresh(interview)
    return interview

@router.put("/{interview_id}", response_model=InterviewSchema)
async def update_interview(
    *,
    db: AsyncSession = Depends(deps.get_db),
    interview_id: int,
    interview_in: InterviewUpdate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update interview status or details.
    """
    result = await db.execute(select(Interview).where(Interview.id == interview_id))
    interview = result.scalars().first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found")
    
    update_data = interview_in.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(interview, field, value)
        
    await db.commit()
    await db.refresh(interview)
    return interview

@router.post("/{interview_id}/feedback", response_model=FeedbackSchema)
async def add_feedback(
    *,
    db: AsyncSession = Depends(deps.get_db),
    interview_id: int,
    feedback_in: FeedbackCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Add feedback for an interview.
    """
    result = await db.execute(select(Interview).where(Interview.id == interview_id))
    interview = result.scalars().first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found")
        
    # Check if feedback already exists
    fb_result = await db.execute(select(Feedback).where(Feedback.interview_id == interview_id))
    if fb_result.scalars().first():
        raise HTTPException(status_code=400, detail="Feedback already exists for this interview")

    feedback = Feedback(**feedback_in.dict())
    db.add(feedback)
    await db.commit()
    await db.refresh(feedback)
    return feedback
