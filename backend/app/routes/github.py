from fastapi import APIRouter, HTTPException
from datetime import date
import requests

router = APIRouter()


# GitHub Profile Details
@router.get("/github/{username}")
def get_github_profile(username: str):
    url = f"https://api.github.com/users/{username}"

    headers = {
        "User-Agent": "PlacementPrepTracker"
    }

    response = requests.get(url, headers=headers)

    if response.status_code != 200:
        raise HTTPException(status_code=404, detail="GitHub user not found")

    data = response.json()

    return {
        "name": data.get("name"),
        "username": data.get("login"),
        "public_repos": data.get("public_repos"),
        "followers": data.get("followers"),
        "following": data.get("following"),
        "avatar_url": data.get("avatar_url"),
        "profile_url": data.get("html_url"),
        "bio": data.get("bio"),
        "created_at": data.get("created_at")
    }


# GitHub Contribution Stats
@router.get("/github/{username}/stats")
def get_github_stats(username: str):
    url = f"https://github-contributions-api.jogruber.de/v4/{username}"

    response = requests.get(url)

    if response.status_code != 200:
        raise HTTPException(status_code=404, detail="GitHub stats not found")

    data = response.json()
    contributions = data.get("contributions", [])

    total_contributions = sum(day.get("count", 0) for day in contributions)

    # Current streak
    sorted_days = sorted(
        contributions,
        key=lambda x: x["date"],
        reverse=True
    )

    current_streak = 0
    started = False

    for day in sorted_days:
        if day["count"] > 0:
            current_streak += 1
            started = True
        else:
            if started:
                break

    # Longest streak
    longest_streak = 0
    streak = 0

    sorted_days = sorted(
        contributions,
        key=lambda x: x["date"]
    )

    for day in sorted_days:
        if day["count"] > 0:
            streak += 1
            longest_streak = max(longest_streak, streak)
        else:
            streak = 0

    return {
        "total_contributions": total_contributions,
        "current_streak": current_streak,
        "longest_streak": longest_streak,
        "contributions": contributions
    }


# GitHub Repositories
@router.get("/github/{username}/repos")
def get_github_repos(username: str):
    url = f"https://api.github.com/users/{username}/repos"

    headers = {
        "User-Agent": "PlacementPrepTracker"
    }

    response = requests.get(url, headers=headers)

    if response.status_code != 200:
        raise HTTPException(status_code=404, detail="Repositories not found")

    repos = response.json()

    result = []

    for repo in repos:
        result.append({
            "name": repo.get("name"),
            "language": repo.get("language"),
            "stars": repo.get("stargazers_count"),
            "forks": repo.get("forks_count"),
            "repo_url": repo.get("html_url")
        })

    return result