import os
import tempfile
import datetime
from typing import Dict, Any, List
import matplotlib
matplotlib.use('Agg')  # Non-interactive backend for server environments
import matplotlib.pyplot as plt
import numpy as np

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE
from pptx.dml.color import RGBColor

# Design Constants (SaaS Premium Dark Theme)
BG_DARK = RGBColor(11, 19, 43)        # Deep Space Navy
BG_CARD = RGBColor(28, 37, 65)        # Slate Blue
TEXT_LIGHT = RGBColor(240, 242, 245)   # Off White
TEXT_MUTED = RGBColor(140, 150, 170)   # Cool Gray
ACCENT_BLUE = RGBColor(0, 180, 216)    # Cyber Blue
ACCENT_AMBER = RGBColor(255, 191, 0)   # Gold / Warm Amber
BORDER_COLOR = RGBColor(58, 80, 107)   # Muted Blue

class PPTReportGenerator:
    def __init__(self, report_data: Dict[str, Any]):
        self.report_data = report_data
        self.primary_company = report_data["primary_company"]
        self.channels = report_data["channels"]
        self.ai_analysis = report_data["ai_analysis"] or {}
        
        # Initialize PowerPoint Presentation
        self.prs = Presentation()
        # Set 16:9 Widescreen dimensions
        self.prs.slide_width = Inches(13.333)
        self.prs.slide_height = Inches(7.5)
        
        self.temp_dir = tempfile.mkdtemp(prefix="ppt_charts_")

    def _apply_dark_background(self, slide):
        """Applies a rich dark background color to the slide."""
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = BG_DARK

    def _add_slide_title(self, slide, text: str, subtitle_text: str = ""):
        """Adds a consistent styled title and optional subtitle to a slide."""
        title_box = slide.shapes.add_textbox(Inches(0.75), Inches(0.5), Inches(11.83), Inches(1.0))
        tf = title_box.text_frame
        tf.word_wrap = True
        tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
        
        p = tf.paragraphs[0]
        p.text = text.upper()
        p.font.name = "Arial"
        p.font.size = Pt(28)
        p.font.bold = True
        p.font.color.rgb = ACCENT_AMBER
        
        if subtitle_text:
            p2 = tf.add_paragraph()
            p2.text = subtitle_text
            p2.font.name = "Arial"
            p2.font.size = Pt(14)
            p2.font.color.rgb = TEXT_MUTED
            p2.space_before = Pt(4)

    def _create_card(self, slide, left, top, width, height, title: str = ""):
        """Draws a premium styled rectangular card frame for text or charts."""
        shape = slide.shapes.add_shape(
            MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height
        )
        shape.fill.solid()
        shape.fill.fore_color.rgb = BG_CARD
        shape.line.color.rgb = BORDER_COLOR
        shape.line.width = Pt(1.5)
        
        if title:
            tb = slide.shapes.add_textbox(left + Inches(0.2), top + Inches(0.15), width - Inches(0.4), Inches(0.5))
            tf = tb.text_frame
            tf.word_wrap = True
            p = tf.paragraphs[0]
            p.text = title.upper()
            p.font.name = "Arial"
            p.font.size = Pt(14)
            p.font.bold = True
            p.font.color.rgb = ACCENT_BLUE
            
        return shape

    def _generate_bar_chart(self, filename: str, x_data: List[str], y_data: List[Any], title: str, ylabel: str, is_percentage: bool = False) -> str:
        """Generates a beautifully styled Matplotlib bar chart matching the dark dashboard theme."""
        fig, ax = plt.subplots(figsize=(6, 4.5), facecolor='#0b132b')
        ax.set_facecolor('#1c2541')
        
        # Plot bars
        colors = ['#00b4d8' if i == 0 else '#8c96aa' for i in range(len(x_data))]
        # Make primary company highlighted if present
        for idx, name in enumerate(x_data):
            if name.lower() == self.primary_company.lower():
                colors[idx] = '#ffbf00'  # Highlighting primary in Amber Gold
                
        bars = ax.bar(x_data, y_data, color=colors, edgecolor='#3a506b', width=0.5, zorder=3)
        
        # Titles & Labels
        ax.set_title(title, fontsize=12, color='#ffffff', fontweight='bold', pad=15)
        ax.set_ylabel(ylabel, fontsize=10, color='#8c96aa', labelpad=10)
        
        # Styling Grid and Spines
        ax.grid(axis='y', linestyle='--', alpha=0.15, zorder=0)
        for spine in ax.spines.values():
            spine.set_color('#3a506b')
            
        # Tick colors
        ax.tick_params(axis='both', colors='#8c96aa', labelsize=9)
        plt.xticks(rotation=15, ha='right')
        
        # Add labels on top of bars
        for bar in bars:
            height = bar.get_height()
            label_val = f"{height:.1f}%" if is_percentage else f"{int(height):,}"
            ax.annotate(label_val,
                        xy=(bar.get_x() + bar.get_width() / 2, height),
                        xytext=(0, 3),  # 3 points vertical offset
                        textcoords="offset points",
                        ha='center', va='bottom', fontsize=8, color='#f0f2f5', fontweight='bold')
                        
        plt.tight_layout()
        filepath = os.path.join(self.temp_dir, filename)
        plt.savefig(filepath, dpi=200, facecolor=fig.get_facecolor(), edgecolor='none')
        plt.close()
        return filepath

    def build_report(self, output_path: str):
        """Generates all 10 slides and saves the PPT file."""
        self._add_slide_1_cover()
        self._add_slide_2_exec_summary()
        self._add_slide_3_comparison_table()
        self._add_slide_4_content_performance()
        self._add_slide_5_engagement_analysis()
        self._add_slide_6_upload_consistency()
        self._add_slide_7_theme_analysis()
        self._add_slide_8_gap_analysis()
        self._add_slide_9_recommendations()
        self._add_slide_10_rankings()
        
        # Save presentation
        self.prs.save(output_path)
        
        # Cleanup charts
        try:
            for file in os.listdir(self.temp_dir):
                os.remove(os.path.join(self.temp_dir, file))
            os.rmdir(self.temp_dir)
        except Exception as e:
            print(f"Error during PPT cleanup: {e}")

    # ==========================================
    # SLIDE CREATION METHODS
    # ==========================================

    def _add_slide_1_cover(self):
        """Slide 1: Cover Slide"""
        slide_layout = self.prs.slide_layouts[6]  # Blank layout
        slide = self.prs.slides.add_slide(slide_layout)
        self._apply_dark_background(slide)
        
        # Decorative card line in background
        shape = slide.shapes.add_shape(
            MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.5), Inches(0.5), Inches(12.333), Inches(6.5)
        )
        shape.fill.solid()
        shape.fill.fore_color.rgb = BG_CARD
        shape.line.color.rgb = ACCENT_BLUE
        shape.line.width = Pt(2)
        
        # Title and Subtitle Textbox
        tb = slide.shapes.add_textbox(Inches(1.5), Inches(2.0), Inches(10.33), Inches(3.5))
        tf = tb.text_frame
        tf.word_wrap = True
        
        p = tf.paragraphs[0]
        p.text = "VIDEO COMPETITOR INTELLIGENCE\n& PERFORMANCE REPORT"
        p.font.name = "Arial"
        p.font.size = Pt(40)
        p.font.bold = True
        p.font.color.rgb = ACCENT_AMBER
        
        p2 = tf.add_paragraph()
        p2.text = f"Custom intelligence analysis curated for {self.primary_company}"
        p2.font.name = "Arial"
        p2.font.size = Pt(18)
        p2.font.color.rgb = TEXT_LIGHT
        p2.space_before = Pt(20)
        
        p3 = tf.add_paragraph()
        p3.text = f"Generated on {datetime.date.today().strftime('%B %d, %Y')} | Competitive Landscape Matrix"
        p3.font.name = "Arial"
        p3.font.size = Pt(12)
        p3.font.color.rgb = TEXT_MUTED
        p3.space_before = Pt(30)

    def _add_slide_2_exec_summary(self):
        """Slide 2: Executive Summary"""
        slide = self.prs.slides.add_slide(self.prs.slide_layouts[6])
        self._apply_dark_background(slide)
        self._add_slide_title(slide, "Executive Summary", "Strategic overview of the market intelligence report")
        
        # Left Card (Core Finding)
        self._create_card(slide, Inches(0.75), Inches(1.8), Inches(5.6), Inches(4.8), "Key Findings")
        tb1 = slide.shapes.add_textbox(Inches(0.95), Inches(2.5), Inches(5.2), Inches(3.8))
        tf1 = tb1.text_frame
        tf1.word_wrap = True
        p1 = tf1.paragraphs[0]
        raw_exec = self.ai_analysis.get("executive_summary", "No executive summary available.")
        # Strip markdown bold formatting
        p1.text = raw_exec.replace("**", "").replace("*", "")
        p1.font.name = "Arial"
        p1.font.size = Pt(13)
        p1.font.color.rgb = TEXT_LIGHT
        p1.line_spacing = 1.3
        
        # Right Card (Competitive Stance)
        self._create_card(slide, Inches(6.98), Inches(1.8), Inches(5.6), Inches(4.8), "Competitive Positioning")
        tb2 = slide.shapes.add_textbox(Inches(7.18), Inches(2.5), Inches(5.2), Inches(3.8))
        tf2 = tb2.text_frame
        tf2.word_wrap = True
        p2 = tf2.paragraphs[0]
        raw_pos = self.ai_analysis.get("competitive_positioning", "No positioning analysis available.")
        p2.text = raw_pos.replace("**", "").replace("*", "")
        p2.font.name = "Arial"
        p2.font.size = Pt(13)
        p2.font.color.rgb = TEXT_LIGHT
        p2.line_spacing = 1.3

    def _add_slide_3_comparison_table(self):
        """Slide 3: Channel Comparison Table"""
        slide = self.prs.slides.add_slide(self.prs.slide_layouts[6])
        self._apply_dark_background(slide)
        self._add_slide_title(slide, "Channel Comparison Table", "Core metrics and statistics across competitors")
        
        # Create Table shape
        rows = len(self.channels) + 1
        cols = 5
        table_shape = slide.shapes.add_table(
            rows, cols, Inches(0.75), Inches(1.8), Inches(11.83), Inches(4.5)
        )
        table = table_shape.table
        
        # Style Columns widths
        table.columns[0].width = Inches(2.83) # Company
        table.columns[1].width = Inches(2.25) # Channel Name
        table.columns[2].width = Inches(2.25) # Subscribers
        table.columns[3].width = Inches(2.25) # Videos Uploaded
        table.columns[4].width = Inches(2.25) # Total Channel Views
        
        headers = ["COMPANY", "YOUTUBE CHANNEL", "SUBSCRIBERS", "TOTAL UPLOADS", "TOTAL CHANNEL VIEWS"]
        for c_idx, h in enumerate(headers):
            cell = table.cell(0, c_idx)
            cell.fill.solid()
            cell.fill.fore_color.rgb = BG_CARD
            p = cell.text_frame.paragraphs[0]
            p.text = h
            p.alignment = PP_ALIGN.CENTER
            p.font.name = "Arial"
            p.font.size = Pt(12)
            p.font.bold = True
            p.font.color.rgb = ACCENT_AMBER
            
        for r_idx, c in enumerate(self.channels):
            row_idx = r_idx + 1
            data = [
                f"{c['company_name']} {' (Primary)' if c['is_primary'] else ''}",
                c['channel_title'],
                f"{c['subscriber_count']:,}",
                f"{c['video_count']:,}",
                f"{c['view_count']:,}"
            ]
            
            for c_idx, text in enumerate(data):
                cell = table.cell(row_idx, c_idx)
                cell.fill.solid()
                cell.fill.fore_color.rgb = BG_CARD if r_idx % 2 == 0 else BG_DARK
                p = cell.text_frame.paragraphs[0]
                p.text = text
                p.alignment = PP_ALIGN.CENTER
                p.font.name = "Arial"
                p.font.size = Pt(11)
                p.font.color.rgb = TEXT_LIGHT
                # Highlight primary company row border
                if c['is_primary']:
                    p.font.bold = True
                    p.font.color.rgb = ACCENT_BLUE

    def _add_slide_4_content_performance(self):
        """Slide 4: Content Performance (Views)"""
        slide = self.prs.slides.add_slide(self.prs.slide_layouts[6])
        self._apply_dark_background(slide)
        self._add_slide_title(slide, "Content Performance", "Average views per video across channels")
        
        # Left Text Card
        self._create_card(slide, Inches(0.75), Inches(1.8), Inches(5.6), Inches(4.8), "Views Intelligence Gaps")
        tb = slide.shapes.add_textbox(Inches(0.95), Inches(2.5), Inches(5.2), Inches(3.8))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        raw_gaps = self.ai_analysis.get("content_gaps", "No content gaps analysis available.")
        p.text = raw_gaps.replace("**", "").replace("*", "")
        p.font.name = "Arial"
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_LIGHT
        p.line_spacing = 1.3
        
        # Right Chart Card
        self._create_card(slide, Inches(6.98), Inches(1.8), Inches(5.6), Inches(4.8))
        
        # Generate and insert matplotlib chart
        names = [c["company_name"] for c in self.channels]
        avg_views = [c["metrics"]["avg_views"] for c in self.channels]
        chart_path = self._generate_bar_chart("content_views.png", names, avg_views, "Average Views per Video Upload", "Average Views")
        slide.shapes.add_picture(chart_path, Inches(7.18), Inches(1.95), Inches(5.2), Inches(4.5))

    def _add_slide_5_engagement_analysis(self):
        """Slide 5: Engagement Analysis"""
        slide = self.prs.slides.add_slide(self.prs.slide_layouts[6])
        self._apply_dark_background(slide)
        self._add_slide_title(slide, "Engagement Analysis", "Evaluation of subscriber interaction quality")
        
        # Left Chart Card
        self._create_card(slide, Inches(0.75), Inches(1.8), Inches(5.6), Inches(4.8))
        names = [c["company_name"] for c in self.channels]
        engagement_rates = [c["metrics"]["avg_engagement_rate"] for c in self.channels]
        chart_path = self._generate_bar_chart("engagement_er.png", names, engagement_rates, "Audience Engagement Rates", "Engagement Rate (%)", is_percentage=True)
        slide.shapes.add_picture(chart_path, Inches(0.95), Inches(1.95), Inches(5.2), Inches(4.5))
        
        # Right Text Card (Weaknesses Card)
        self._create_card(slide, Inches(6.98), Inches(1.8), Inches(5.6), Inches(4.8), "Engagement Quality & Weaknesses")
        tb = slide.shapes.add_textbox(Inches(7.18), Inches(2.5), Inches(5.2), Inches(3.8))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        raw_weak = self.ai_analysis.get("weaknesses", "No weaknesses analysis available.")
        p.text = raw_weak.replace("**", "").replace("*", "")
        p.font.name = "Arial"
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_LIGHT
        p.line_spacing = 1.3

    def _add_slide_6_upload_consistency(self):
        """Slide 6: Upload Consistency"""
        slide = self.prs.slides.add_slide(self.prs.slide_layouts[6])
        self._apply_dark_background(slide)
        self._add_slide_title(slide, "Upload Frequency & Cadence", "Analysis of channel posting schedules and gap intervals")
        
        # Left Text Card (Opportunities Card)
        self._create_card(slide, Inches(0.75), Inches(1.8), Inches(5.6), Inches(4.8), "Upload Consistency Analysis")
        tb = slide.shapes.add_textbox(Inches(0.95), Inches(2.5), Inches(5.2), Inches(3.8))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        raw_opp = self.ai_analysis.get("opportunities", "No opportunities analysis available.")
        p.text = raw_opp.replace("**", "").replace("*", "")
        p.font.name = "Arial"
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_LIGHT
        p.line_spacing = 1.3
        
        # Right Chart Card
        self._create_card(slide, Inches(6.98), Inches(1.8), Inches(5.6), Inches(4.8))
        names = [c["company_name"] for c in self.channels]
        consistency_scores = [c["metrics"]["posting_consistency_score"] for c in self.channels]
        chart_path = self._generate_bar_chart("consistency.png", names, consistency_scores, "Upload Consistency Score (higher = more stable intervals)", "Consistency Score")
        slide.shapes.add_picture(chart_path, Inches(7.18), Inches(1.95), Inches(5.2), Inches(4.5))

    def _add_slide_7_theme_analysis(self):
        """Slide 7: Topic & Theme Analysis"""
        slide = self.prs.slides.add_slide(self.prs.slide_layouts[6])
        self._apply_dark_background(slide)
        self._add_slide_title(slide, "Topic & Theme Analysis", "Dominant focus areas and content styling patterns")
        
        # 3 Column Cards for theme insights
        col_width = Inches(3.68)
        spacing = Inches(0.4)
        
        for idx, c in enumerate(self.channels[:3]):  # Show up to 3 competitors
            left_pos = Inches(0.75) + idx * (col_width + spacing)
            self._create_card(slide, left_pos, Inches(1.8), col_width, Inches(4.8), c["company_name"])
            
            tb = slide.shapes.add_textbox(left_pos + Inches(0.2), Inches(2.5), col_width - Inches(0.4), Inches(3.8))
            tf = tb.text_frame
            tf.word_wrap = True
            
            p = tf.paragraphs[0]
            p.text = f"Primary Theme: {c['metrics']['primary_theme']}\n\n"
            p.font.bold = True
            p.font.size = Pt(14)
            p.font.color.rgb = ACCENT_AMBER
            
            p2 = tf.add_paragraph()
            p2.text = (
                f"• Recommended Cadence: {c['metrics']['best_posting_cadence']}\n"
                f"• Upload frequency average: {c['metrics']['upload_frequency_days']} days\n"
                f"• Shorts video ratio: {c['metrics']['shorts_ratio']}%\n"
                f"• Content Diversity: {c['metrics']['diversity_score']}/100\n"
                f"• Active Subscribers: {c['subscriber_count']:,}\n"
            )
            p2.font.size = Pt(12)
            p2.font.color.rgb = TEXT_LIGHT
            p2.space_before = Pt(10)
            p2.line_spacing = 1.3

    def _add_slide_8_gap_analysis(self):
        """Slide 8: Gap Analysis"""
        slide = self.prs.slides.add_slide(self.prs.slide_layouts[6])
        self._apply_dark_background(slide)
        self._add_slide_title(slide, "Competitor Gap Analysis", "Major gaps holding back the channel from maximum reach")
        
        # Large Card
        self._create_card(slide, Inches(0.75), Inches(1.8), Inches(11.83), Inches(4.8), "Identified Competitive Gaps & Strategy Adjustments")
        tb = slide.shapes.add_textbox(Inches(0.95), Inches(2.5), Inches(11.43), Inches(3.8))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        raw_gaps = self.ai_analysis.get("content_gaps", "No gap analysis details.")
        p.text = raw_gaps.replace("**", "").replace("*", "")
        p.font.name = "Arial"
        p.font.size = Pt(14)
        p.font.color.rgb = TEXT_LIGHT
        p.line_spacing = 1.4

    def _add_slide_9_recommendations(self):
        """Slide 9: Strategic Recommendations"""
        slide = self.prs.slides.add_slide(self.prs.slide_layouts[6])
        self._apply_dark_background(slide)
        self._add_slide_title(slide, "Strategic Recommendations", "Actionable advisory directions for execution")
        
        # Left Column (Action Items Card)
        self._create_card(slide, Inches(0.75), Inches(1.8), Inches(11.83), Inches(4.8), "High-Impact Action Plan")
        tb = slide.shapes.add_textbox(Inches(0.95), Inches(2.5), Inches(11.43), Inches(3.8))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        raw_rec = self.ai_analysis.get("recommendations", "No recommendations details.")
        p.text = raw_rec.replace("**", "").replace("*", "")
        p.font.name = "Arial"
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_LIGHT
        p.line_spacing = 1.4

    def _add_slide_10_rankings(self):
        """Slide 10: Final Competitive Rankings"""
        slide = self.prs.slides.add_slide(self.prs.slide_layouts[6])
        self._apply_dark_background(slide)
        self._add_slide_title(slide, "Final Competitive Standings", "Aggregated intelligence positions based on weighted marketing score model")
        
        # Left Rankings list
        self._create_card(slide, Inches(0.75), Inches(1.8), Inches(5.6), Inches(4.8), "Competitor Score Matrix")
        
        # Sort channels by score
        sorted_channels = sorted(self.channels, key=lambda x: x["score"], reverse=True)
        tb1 = slide.shapes.add_textbox(Inches(0.95), Inches(2.5), Inches(5.2), Inches(3.8))
        tf1 = tb1.text_frame
        tf1.word_wrap = True
        
        for idx, c in enumerate(sorted_channels):
            p = tf1.add_paragraph() if idx > 0 else tf1.paragraphs[0]
            primary_indicator = " ⭐ PRIMARY" if c["is_primary"] else ""
            p.text = f"RANK #{idx+1}: {c['company_name']}{primary_indicator}\nChannel Score: {c['score']}/100"
            p.font.bold = True
            p.font.size = Pt(13)
            p.font.color.rgb = ACCENT_BLUE if c["is_primary"] else TEXT_LIGHT
            p.space_after = Pt(15)
            
            p2 = tf1.add_paragraph()
            p2.text = f"Subs: {c['subscriber_count']:,} | Avg Views: {c['metrics']['avg_views']:,} | Engagement: {c['metrics']['avg_engagement_rate']:.2f}%"
            p2.font.size = Pt(10)
            p2.font.color.rgb = TEXT_MUTED
            p2.space_after = Pt(10)
            
        # Right Justification
        self._create_card(slide, Inches(6.98), Inches(1.8), Inches(5.6), Inches(4.8), "Weighted Standings Justification")
        tb2 = slide.shapes.add_textbox(Inches(7.18), Inches(2.5), Inches(5.2), Inches(3.8))
        tf2 = tb2.text_frame
        tf2.word_wrap = True
        p_just = tf2.paragraphs[0]
        raw_just = self.ai_analysis.get("ranking_justification", "No ranking justification available.")
        p_just.text = raw_just.replace("**", "").replace("*", "")
        p_just.font.name = "Arial"
        p_just.font.size = Pt(12)
        p_just.font.color.rgb = TEXT_LIGHT
        p_just.line_spacing = 1.3
