from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.api import deps
from app.models.user import User
from app.models.candidate import Candidate
from app.schemas.candidate import Candidate as CandidateSchema, CandidateCreate, CandidateUpdate

router = APIRouter()

@router.get("/", response_model=List[CandidateSchema])
async def read_candidates(
    db: AsyncSession = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Retrieve candidates.
    """
    result = await db.execute(select(Candidate).offset(skip).limit(limit))
    candidates = result.scalars().all()
    return candidates

@router.post("/", response_model=CandidateSchema)
async def create_candidate(
    *,
    db: AsyncSession = Depends(deps.get_db),
    candidate_in: CandidateCreate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Create new candidate.
    """
    candidate = Candidate(**candidate_in.dict())
    db.add(candidate)
    await db.commit()
    await db.refresh(candidate)
    return candidate

@router.get("/{candidate_id}", response_model=CandidateSchema)
async def read_candidate(
    *,
    db: AsyncSession = Depends(deps.get_db),
    candidate_id: int,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get candidate by ID.
    """
    result = await db.execute(select(Candidate).where(Candidate.id == candidate_id))
    candidate = result.scalars().first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return candidate

@router.put("/{candidate_id}", response_model=CandidateSchema)
async def update_candidate(
    *,
    db: AsyncSession = Depends(deps.get_db),
    candidate_id: int,
    candidate_in: CandidateUpdate,
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Update a candidate.
    """
    result = await db.execute(select(Candidate).where(Candidate.id == candidate_id))
    candidate = result.scalars().first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    update_data = candidate_in.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(candidate, field, value)
        
    await db.commit()
    await db.refresh(candidate)
    return candidate

@router.post("/{candidate_id}/resume")
async def upload_resume(
    *,
    db: AsyncSession = Depends(deps.get_db),
    candidate_id: int,
    file: UploadFile = File(...),
    current_user: User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Upload resume for a candidate.
    """
    result = await db.execute(select(Candidate).where(Candidate.id == candidate_id))
    candidate = result.scalars().first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    # In a real app, save to S3 or similar and store the URL
    # Here we mock it
    resume_url = f"/uploads/resumes/{candidate_id}_{file.filename}"
    candidate.resume_url = resume_url
    
    await db.commit()
    return {"message": "Resume uploaded successfully", "resume_url": resume_url}
