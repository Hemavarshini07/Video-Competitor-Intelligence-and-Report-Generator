import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.database.db import engine, Base
from backend.api.routes import router

# Automatically create all SQLite database tables upon server start
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Video Competitor Intelligence & Report Generator API",
    description="Full-stack marketing analysis platform tracking YouTube channels, scoring competitors, and exporting premium PowerPoint pitch decks.",
    version="1.0.0"
)

# Configure CORS for seamless frontend integrations
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Permits Vercel deployment connections and local dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount API router
app.include_router(router, prefix="/api")

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "Video Competitor Intelligence & Report Generator API",
        "version": "1.0.0",
        "documentation": "/docs"
    }

if __name__ == "__main__":
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
