# SmartHire ATS Backend

This is the backend API for the SmartHire Applicant Tracking System, built with FastAPI and PostgreSQL.

## Tech Stack
- FastAPI
- PostgreSQL
- SQLAlchemy (async)
- Alembic for migrations
- Pydantic for validation
- JWT for authentication

## Setup Instructions

1. **Create a Virtual Environment**
   ```bash
   python -m venv venv
   source venv/bin/activate # Linux/Mac
   venv\Scripts\activate # Windows
   ```

2. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment Variables**
   The `.env` file is already created with defaults. Ensure you update `SECRET_KEY` in production. Make sure you have a PostgreSQL database running matching the credentials.

4. **Initialize Alembic (if not already done)**
   ```bash
   alembic init -t async alembic
   ```
   *Note: This boilerplate already includes Alembic configuration.*

5. **Run Database Migrations**
   ```bash
   alembic revision --autogenerate -m "Initial migration"
   alembic upgrade head
   ```

6. **Start the Development Server**
   ```bash
   uvicorn app.main:app --reload
   ```

The API will be available at `http://localhost:8000`.
Swagger Documentation will be available at `http://localhost:8000/docs`.

## Folder Structure
Follows clean architecture principles:
- `app/api/`: API routers and endpoints
- `app/core/`: Configuration and security
- `app/database/`: Database setup and sessions
- `app/models/`: SQLAlchemy ORM models
- `app/schemas/`: Pydantic validation schemas
- `app/services/`: Business logic layer
- `app/repositories/`: Database abstraction layer (optional but good practice)
- `app/middleware/`: Custom middlewares
- `app/utils/`: Helper functions
- `app/dependencies/`: FastAPI dependencies (like get_db, get_current_user)
