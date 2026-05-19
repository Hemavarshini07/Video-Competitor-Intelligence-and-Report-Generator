import os
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks, status
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from backend.database.db import get_db
from backend.models.schemas import ReportCreate, ReportResponse
from backend.services.report_service import ReportService
from backend.ppt.generator import PPTReportGenerator

router = APIRouter()

@router.post("/generate-report", status_code=status.HTTP_202_ACCEPTED)
def generate_report(
    payload: ReportCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    """
    Submits a competitive analysis request.
    Queues a background job to aggregate YouTube stats and run AI models.
    Returns the report Job ID immediately.
    """
    if not payload.primary_company.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Primary company name must not be empty"
        )
        
    try:
        report_id = ReportService.create_report_job(db, payload, background_tasks)
        return {"report_id": report_id, "status": "processing"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to schedule analysis job: {str(e)}"
        )

@router.get("/report/{report_id}")
def get_report(report_id: str, db: Session = Depends(get_db)):
    """
    Retrieves the report details and metrics.
    If the status is 'processing', returns the state without metrics.
    """
    report = ReportService.get_report_by_id(db, report_id)
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Report with ID '{report_id}' not found"
        )
    return report

@router.get("/download-ppt/{report_id}")
def download_ppt(report_id: str, db: Session = Depends(get_db)):
    """
    Generates a beautifully styled professional widescreen PowerPoint (.pptx) file
    incorporating all channel metrics and custom styled bar charts, and initiates file download.
    """
    report = ReportService.get_report_by_id(db, report_id)
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Report with ID '{report_id}' not found"
        )
        
    if report["status"] != "completed":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Report is not completed yet. Current status: {report['status']}"
        )
        
    try:
        # Define PowerPoint storage path
        temp_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "temp_ppt")
        os.makedirs(temp_dir, exist_ok=True)
        
        ppt_filename = f"Competitor_Intelligence_Report_{report_id[:8]}.pptx"
        ppt_path = os.path.join(temp_dir, ppt_filename)
        
        # Build PPT using custom templates and Matplotlib charts
        generator = PPTReportGenerator(report)
        generator.build_report(ppt_path)
        
        if not os.path.exists(ppt_path):
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to generate PowerPoint file on disk."
            )
            
        return FileResponse(
            path=ppt_path,
            filename=ppt_filename,
            media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation"
        )
        
    except Exception as e:
        import traceback
        tb = traceback.format_exc()
        print(f"Error exporting PowerPoint: {e}\n{tb}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to construct PowerPoint document: {str(e)}"
        )
