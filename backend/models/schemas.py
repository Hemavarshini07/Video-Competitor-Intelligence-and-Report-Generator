import datetime
from typing import List, Optional
from sqlalchemy import Column, String, Integer, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from pydantic import BaseModel

from backend.database.db import Base

# ==========================================
# SQLALCHEMY ORM MODELS
# ==========================================

class Report(Base):
    __tablename__ = "reports"

    id = Column(String, primary_key=True, index=True)
    primary_company = Column(String, nullable=False)
    competitors = Column(String, nullable=False)  # JSON-serialized list of strings
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    status = Column(String, default="pending")  # pending, processing, completed, failed
    error_message = Column(String, nullable=True)

    # Relationships
    channels = relationship("Channel", back_populates="report", cascade="all, delete-orphan")
    ai_analysis = relationship("AIAnalysis", uselist=False, back_populates="report", cascade="all, delete-orphan")


class Channel(Base):
    __tablename__ = "channels"

    id = Column(String, primary_key=True, index=True)  # UUID or YouTube Channel ID
    report_id = Column(String, ForeignKey("reports.id", ondelete="CASCADE"), nullable=False)
    company_name = Column(String, nullable=False)
    is_primary = Column(Boolean, default=False)
    channel_id = Column(String, nullable=False)
    channel_title = Column(String, nullable=False)
    subscriber_count = Column(Integer, default=0)
    video_count = Column(Integer, default=0)
    view_count = Column(Integer, default=0)
    custom_url = Column(String, nullable=True)
    thumbnail_url = Column(String, nullable=True)
    score = Column(Float, default=0.0)  # Competitor Intelligence Score out of 100

    # Relationships
    report = relationship("Report", back_populates="channels")
    videos = relationship("Video", back_populates="channel", cascade="all, delete-orphan")


class Video(Base):
    __tablename__ = "videos"

    id = Column(String, primary_key=True, index=True)  # YouTube Video ID
    channel_db_id = Column(String, ForeignKey("channels.id", ondelete="CASCADE"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    published_at = Column(DateTime, nullable=False)
    view_count = Column(Integer, default=0)
    like_count = Column(Integer, default=0)
    comment_count = Column(Integer, default=0)
    duration = Column(String, nullable=True)
    thumbnail_url = Column(String, nullable=True)

    # Relationships
    channel = relationship("Channel", back_populates="videos")


class AIAnalysis(Base):
    __tablename__ = "ai_analyses"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    report_id = Column(String, ForeignKey("reports.id", ondelete="CASCADE"), unique=True, nullable=False)
    executive_summary = Column(Text, nullable=True)
    competitive_positioning = Column(Text, nullable=True)
    content_gaps = Column(Text, nullable=True)
    weaknesses = Column(Text, nullable=True)
    opportunities = Column(Text, nullable=True)
    recommendations = Column(Text, nullable=True)
    ranking_justification = Column(Text, nullable=True)

    # Relationships
    report = relationship("Report", back_populates="ai_analysis")


# ==========================================
# PYDANTIC SCHEMAS FOR API
# ==========================================

class ReportCreate(BaseModel):
    primary_company: str
    competitors: List[str]
    youtube_api_key: Optional[str] = None
    gemini_api_key: Optional[str] = None
    openai_api_key: Optional[str] = None

class VideoResponse(BaseModel):
    id: str
    title: str
    description: Optional[str] = None
    published_at: datetime.datetime
    view_count: int
    like_count: int
    comment_count: int
    duration: Optional[str] = None
    thumbnail_url: Optional[str] = None

    class Config:
        from_attributes = True

class ChannelResponse(BaseModel):
    id: str
    company_name: str
    is_primary: bool
    channel_id: str
    channel_title: str
    subscriber_count: int
    video_count: int
    view_count: int
    custom_url: Optional[str] = None
    thumbnail_url: Optional[str] = None
    score: float
    videos: List[VideoResponse] = []

    class Config:
        from_attributes = True

class AIAnalysisResponse(BaseModel):
    executive_summary: Optional[str] = None
    competitive_positioning: Optional[str] = None
    content_gaps: Optional[str] = None
    weaknesses: Optional[str] = None
    opportunities: Optional[str] = None
    recommendations: Optional[str] = None
    ranking_justification: Optional[str] = None

    class Config:
        from_attributes = True

class ReportResponse(BaseModel):
    id: str
    primary_company: str
    competitors: List[str]
    created_at: datetime.datetime
    status: str
    error_message: Optional[str] = None
    channels: List[ChannelResponse] = []
    ai_analysis: Optional[AIAnalysisResponse] = None

    class Config:
        from_attributes = True
