"""Article filtering helpers for the scrape pipeline."""

from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo


def is_recent(published_at: datetime | None, tz_name: str, within_hours: int) -> bool:
    """Return True if the article was published within the last ``within_hours`` hours.

    Scheduled scrapes use a rolling window rather than a strict "published today"
    calendar check. A daily paper's articles are usually dated the previous day, so
    when the cron runs early in the morning a calendar-day check would drop every
    article and the run would ingest nothing. Articles without a publish date, or
    with a future date, are treated as recent so they are never silently dropped.
    """
    if published_at is None:
        return True

    tz = ZoneInfo(tz_name)
    if published_at.tzinfo is None:
        published_at = published_at.replace(tzinfo=timezone.utc)

    now = datetime.now(tz)
    published_local = published_at.astimezone(tz)
    if published_local > now:
        return True
    return now - published_local <= timedelta(hours=within_hours)
