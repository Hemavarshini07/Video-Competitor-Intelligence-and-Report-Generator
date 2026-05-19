import datetime
import math
import re
from typing import List, Dict, Any

def parse_iso_duration(duration_str: str) -> int:
    """
    Parses a YouTube ISO 8601 duration (e.g., PT15M33S, PT1H2M, PT45S) into seconds.
    """
    if not duration_str:
        return 600  # Default 10 mins
        
    pattern = re.compile(r'PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?')
    match = pattern.match(duration_str)
    if not match:
        return 600
        
    hours = int(match.group(1)) if match.group(1) else 0
    minutes = int(match.group(2)) if match.group(2) else 0
    seconds = int(match.group(3)) if match.group(3) else 0
    
    return hours * 3600 + minutes * 60 + seconds

def calculate_channel_metrics(channel_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Analyzes raw channel and video data to compute marketing intelligence metrics.
    """
    videos = channel_data.get("videos", [])
    if not videos:
        return {
            "avg_views": 0,
            "avg_engagement_rate": 0.0,
            "upload_frequency_days": 30.0,
            "posting_consistency_score": 50.0,
            "shorts_ratio": 0.0,
            "diversity_score": 50.0,
            "primary_theme": "Generic",
            "best_posting_cadence": "Weekly"
        }
        
    total_videos = len(videos)
    
    # 1. Average Views
    total_views = sum(v.get("view_count", 0) for v in videos)
    avg_views = total_views / total_videos
    
    # 2. Average Engagement Rate: ((likes + comments) / views) * 100
    engagement_rates = []
    for v in videos:
        views = v.get("view_count", 0)
        likes = v.get("like_count", 0)
        comments = v.get("comment_count", 0)
        if views > 0:
            rate = ((likes + comments) / views) * 100
            engagement_rates.append(rate)
        else:
            engagement_rates.append(0.0)
            
    avg_engagement_rate = sum(engagement_rates) / len(engagement_rates) if engagement_rates else 0.0
    
    # 3. Upload Frequency and Posting Consistency
    # Sort videos by publish date (newest first)
    sorted_videos = sorted(videos, key=lambda x: x.get("published_at"), reverse=True)
    
    gaps = []
    for i in range(len(sorted_videos) - 1):
        delta = sorted_videos[i]["published_at"] - sorted_videos[i+1]["published_at"]
        gaps.append(max(0.1, delta.total_seconds() / 86400.0))  # Gaps in days
        
    if gaps:
        avg_gap = sum(gaps) / len(gaps)
        # Consistency score based on Coefficient of Variation (std dev / mean)
        mean_gap = avg_gap
        variance = sum((x - mean_gap) ** 2 for x in gaps) / len(gaps)
        std_dev = math.sqrt(variance)
        
        cv = std_dev / mean_gap if mean_gap > 0 else 1.0
        # Lower CV means high consistency. CV = 0 means perfectly consistent. CV >= 1 means very inconsistent.
        posting_consistency_score = max(10, min(100, 100 - int(cv * 40)))
    else:
        avg_gap = 14.0  # Default 2 weeks
        posting_consistency_score = 50.0
        
    # 4. Shorts vs Long-form Ratio
    shorts_count = 0
    long_count = 0
    for v in videos:
        dur_seconds = parse_iso_duration(v.get("duration"))
        # YouTube Shorts are vertical videos under 60 seconds. We'll identify them by duration < 60s
        if dur_seconds < 60 or "#shorts" in v.get("title", "").lower():
            shorts_count += 1
        else:
            long_count += 1
            
    shorts_ratio = shorts_count / total_videos if total_videos > 0 else 0.0
    
    # 5. Content Diversity Score (out of 100)
    # Evaluates how varied the video lengths and engagement rates are, plus tags coverage
    duration_variance = 0.0
    durations = [parse_iso_duration(v.get("duration")) for v in videos]
    if durations:
        mean_dur = sum(durations) / len(durations)
        dur_var = sum((x - mean_dur) ** 2 for x in durations) / len(durations)
        duration_variance = math.sqrt(dur_var)
        
    # Having both shorts and long form improves diversity
    has_mix = 30 if (shorts_count > 0 and long_count > 0) else 10
    duration_spread = min(40, int(duration_variance / 60.0))  # Up to 40 points for varied lengths
    
    # Text length variety (descriptions length)
    desc_lengths = [len(v.get("description", "")) for v in videos]
    avg_desc_len = sum(desc_lengths) / len(desc_lengths) if desc_lengths else 0
    desc_points = min(30, int(avg_desc_len / 50.0))  # Up to 30 points for descriptive posts
    
    diversity_score = has_mix + duration_spread + desc_points
    
    # 6. Content Themes extraction (very simple keyword matching)
    keywords = {
        "Product & Launch": ["introducing", "launch", "product", "features", "new", "release"],
        "Tutorial & Guides": ["how to", "tutorial", "guide", "learn", "setup", "tips", "beginner"],
        "Community & Vlogs": ["vlog", "behind the scenes", "routine", "q&a", "community", "meetup"],
        "Review & Comparisons": ["vs", "compare", "review", "honest", "is it worth", "hype"],
        "Viral & Shorts": ["shorts", "tiktok", "hack", "viral", "quick"]
    }
    
    theme_counts = {k: 0 for k in keywords}
    for v in videos:
        title_lower = v.get("title", "").lower()
        matched = False
        for theme, kw_list in keywords.items():
            if any(kw in title_lower for kw in kw_list):
                theme_counts[theme] += 1
                matched = True
        if not matched:
            # Check desc too
            desc_lower = v.get("description", "").lower()
            for theme, kw_list in keywords.items():
                if any(kw in desc_lower for kw in kw_list):
                    theme_counts[theme] += 1
                    
    primary_theme = max(theme_counts, key=theme_counts.get)
    # If no theme matched, make it general marketing
    if theme_counts[primary_theme] == 0:
        primary_theme = "Corporate Insights"
        
    # Best posting cadence recommendation
    if avg_gap <= 2.0:
        best_posting_cadence = "Daily / High Frequency"
    elif avg_gap <= 5.0:
        best_posting_cadence = "Twice Weekly"
    elif avg_gap <= 9.0:
        best_posting_cadence = "Weekly"
    elif avg_gap <= 16.0:
        best_posting_cadence = "Bi-Weekly"
    else:
        best_posting_cadence = "Monthly"
        
    return {
        "avg_views": int(avg_views),
        "avg_engagement_rate": avg_engagement_rate,
        "upload_frequency_days": round(avg_gap, 1),
        "posting_consistency_score": posting_consistency_score,
        "shorts_ratio": round(shorts_ratio * 100, 1),
        "diversity_score": min(100, diversity_score),
        "primary_theme": primary_theme,
        "best_posting_cadence": best_posting_cadence
    }

def rank_and_score_channels(channels_metrics: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    Ranks channels using a weighted score out of 100.
    Weights:
    - Engagement Rate = 30%
    - Average Views = 20%
    - Consistency = 20%
    - Subscriber Base = 15%
    - Content Diversity = 15%
    """
    if not channels_metrics:
        return []
        
    # Extract maxes for normalization
    max_subs = max(1, max(c["subscriber_count"] for c in channels_metrics))
    max_engagement = max(0.001, max(c["metrics"]["avg_engagement_rate"] for c in channels_metrics))
    max_views = max(1, max(c["metrics"]["avg_views"] for c in channels_metrics))
    
    scored_channels = []
    for c in channels_metrics:
        m = c["metrics"]
        
        # 1. Engagement Score (normalized relative to max engagement)
        score_engagement = (m["avg_engagement_rate"] / max_engagement) * 100
        
        # 2. Avg Views Score (normalized relative to max views)
        score_views = (m["avg_views"] / max_views) * 100
        
        # 3. Consistency Score (directly mapped from calculation)
        score_consistency = m["posting_consistency_score"]
        
        # 4. Subscriber Score (normalized relative to max subscribers)
        score_subscribers = (c["subscriber_count"] / max_subs) * 100
        
        # 5. Diversity Score (directly mapped from calculation)
        score_diversity = m["diversity_score"]
        
        # Weighted aggregate
        final_score = (
            (score_engagement * 0.30) +
            (score_views * 0.20) +
            (score_consistency * 0.20) +
            (score_subscribers * 0.15) +
            (score_diversity * 0.15)
        )
        
        c["score"] = round(final_score, 1)
        scored_channels.append(c)
        
    # Sort in descending order of score
    return sorted(scored_channels, key=lambda x: x["score"], reverse=True)
