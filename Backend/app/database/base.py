# Import all the models, so that Base has them before being
# imported by Alembic
from app.database.base_class import Base  # noqa
from app.models.user import User  # noqa
from app.models.job import Job  # noqa
from app.models.candidate import Candidate  # noqa
from app.models.interview import Interview  # noqa
from app.models.feedback import Feedback  # noqa
