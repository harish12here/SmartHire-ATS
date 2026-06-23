from datetime import datetime, timezone
import enum
from sqlalchemy import Integer, DateTime, Enum, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base_class import Base
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.candidate import Candidate
    from app.models.feedback import Feedback

class InterviewStatus(str, enum.Enum):
    SCHEDULED = "scheduled"
    COMPLETED = "completed"
    CANCELED = "canceled"

class Interview(Base):
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    candidate_id: Mapped[int] = mapped_column(Integer, ForeignKey("candidate.id"), nullable=False)
    interviewer_id: Mapped[int] = mapped_column(Integer, ForeignKey("user.id"), nullable=False)
    scheduled_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    status: Mapped[InterviewStatus] = mapped_column(Enum(InterviewStatus), default=InterviewStatus.SCHEDULED)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    # Relationships
    candidate: Mapped["Candidate"] = relationship("Candidate")
    interviewer: Mapped["User"] = relationship("User")
    feedback: Mapped["Feedback"] = relationship("Feedback", back_populates="interview", uselist=False)
