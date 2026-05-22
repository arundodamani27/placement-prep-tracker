from fastapi import APIRouter, HTTPException
import requests

router = APIRouter()


# GitHub Profile Details
@router.get("/github/{username}")
def get_github_profile(username: str):
    url = f"https://api.github.com/users/{username}"

    response = requests.get(url)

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

    return {
        "total_contributions": data.get("total", {}).get("total", 0),
        "current_streak": data.get("total", {}).get("currentStreak", 0),
        "longest_streak": data.get("total", {}).get("longestStreak", 0)
    }


# GitHub Repositories (optional, useful later)
@router.get("/github/{username}/repos")
def get_github_repos(username: str):
    url = f"https://api.github.com/users/{username}/repos"

    response = requests.get(url)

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