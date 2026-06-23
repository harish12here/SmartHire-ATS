from datetime import datetime, timezone
from sqlalchemy import Integer, DateTime, ForeignKey, Text, Float
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base_class import Base
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.interview import Interview

class Feedback(Base):
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    interview_id: Mapped[int] = mapped_column(Integer, ForeignKey("interview.id", ondelete="CASCADE"), unique=True, nullable=False)
    technical_score: Mapped[float] = mapped_column(Float, nullable=False) # 1.0 to 5.0
    communication_score: Mapped[float] = mapped_column(Float, nullable=False) # 1.0 to 5.0
    recommendation: Mapped[str] = mapped_column(Text, nullable=False) # Strong Hire, Hire, No Hire
    comments: Mapped[str] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    # Relationships
    interview: Mapped["Interview"] = relationship("Interview", back_populates="feedback")
