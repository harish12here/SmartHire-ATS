from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.api import api_router
from app.core.config import settings

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    description="Backend API for SmartHire ATS",
    version=settings.VERSION,
)

# Set all CORS enabled origins
cors_origins = [str(origin).rstrip("/") for origin in settings.BACKEND_CORS_ORIGINS]
# Add common localhost variants for development
if not cors_origins or cors_origins == ['']:
    cors_origins = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:8000",
        "http://localhost:8080",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "http://127.0.0.1:8000",
        "http://127.0.0.1:8080",
    ]
else:
    # Add common localhost variants even if CORS_ORIGINS is defined
    cors_origins.extend([
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ])

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health", tags=["healthcheck"])
async def health_check():
    return {"status": "ok", "message": "API is healthy"}

app.include_router(api_router, prefix=settings.API_V1_STR)
