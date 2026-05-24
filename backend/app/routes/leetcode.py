from fastapi import APIRouter, HTTPException
import requests
import json
from datetime import date

router = APIRouter()

LEETCODE_API = "https://leetcode.com/graphql"


def execute_query(query, variables):
    response = requests.post(
        LEETCODE_API,
        json={
            "query": query,
            "variables": variables
        },
        headers={
            "Content-Type": "application/json",
            "Referer": "https://leetcode.com"
        }
    )

    if response.status_code != 200:
        raise HTTPException(status_code=404, detail="LeetCode user not found")

    return response.json()


@router.get("/leetcode/{username}")
def get_leetcode_profile(username: str):
    query = """
    query userProfile($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
          reputation
          userAvatar
        }
        submitStats {
          acSubmissionNum {
            difficulty
            count
            submissions
          }
        }
      }
    }
    """

    data = execute_query(query, {"username": username})

    user = data.get("data", {}).get("matchedUser")

    if not user:
        raise HTTPException(status_code=404, detail="LeetCode user not found")

    stats = user["submitStats"]["acSubmissionNum"]

    easy = 0
    medium = 0
    hard = 0
    total = 0
    submissions = 0

    for item in stats:
        if item["difficulty"] == "Easy":
            easy = item["count"]
        elif item["difficulty"] == "Medium":
            medium = item["count"]
        elif item["difficulty"] == "Hard":
            hard = item["count"]
        elif item["difficulty"] == "All":
            total = item["count"]
            submissions = item["submissions"]

    acceptance = 0
    if submissions > 0:
        acceptance = round((total / submissions) * 100, 2)

    return {
        "username": user["username"],
        "avatar": user["profile"]["userAvatar"],
        "ranking": user["profile"]["ranking"],
        "reputation": user["profile"]["reputation"],
        "total_solved": total,
        "easy": easy,
        "medium": medium,
        "hard": hard,
        "acceptance": acceptance
    }


@router.get("/leetcode/{username}/calendar")
def get_leetcode_calendar(username: str):
    query = """
    query userCalendar($username: String!) {
      matchedUser(username: $username) {
        userCalendar {
          submissionCalendar
        }
      }
    }
    """

    data = execute_query(query, {"username": username})

    user = data.get("data", {}).get("matchedUser")

    if not user:
        raise HTTPException(status_code=404, detail="LeetCode user not found")

    raw_calendar = user["userCalendar"]["submissionCalendar"]
    calendar_json = json.loads(raw_calendar)

    contributions = []

    for timestamp, count in calendar_json.items():
        dt = date.fromtimestamp(int(timestamp))

        if count == 0:
            level = 0
        elif count <= 2:
            level = 1
        elif count <= 5:
            level = 2
        elif count <= 10:
            level = 3
        else:
            level = 4

        contributions.append({
            "date": dt.isoformat(),
            "count": count,
            "level": level
        })

    contributions.sort(key=lambda x: x["date"])

    # current streak
    sorted_days = sorted(contributions, key=lambda x: x["date"], reverse=True)

    current_streak = 0
    started = False

    for day in sorted_days:
        if day["count"] > 0:
            current_streak += 1
            started = True
        else:
            if started:
                break

    # longest streak
    longest_streak = 0
    streak = 0

    for day in contributions:
        if day["count"] > 0:
            streak += 1
            longest_streak = max(longest_streak, streak)
        else:
            streak = 0

    return {
        "current_streak": current_streak,
        "longest_streak": longest_streak,
        "contributions": contributions
    }