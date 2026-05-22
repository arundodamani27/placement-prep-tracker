# Placement Prep Dashboard 🚀

A full-stack web application designed to help students track their software placement preparation in one centralized dashboard.

## Problem Statement

Students preparing for software placements use multiple platforms such as:

- GitHub for project activity
- LeetCode for coding practice
- Notes/to-do apps for study planning
- Resume tools
- Aptitude platforms
- Core subject notes

Because everything is scattered, it becomes difficult to:

- track progress consistently
- monitor coding activity
- identify weak areas
- stay motivated
- measure placement readiness

This project aims to solve that problem by providing a single dashboard for preparation tracking.

---

## Current Features

### GitHub Tracker ✅
Currently implemented:

- Fetch GitHub profile using username
- Display profile details
- Show public repositories count
- Followers / Following count
- Total GitHub contributions
- Current contribution streak
- Longest contribution streak

---

## Planned Features

### LeetCode Tracker
- Problems solved
- Easy / Medium / Hard count
- Contest rating
- Coding streak
- Topic-wise progress

### Study Tracker
Track preparation progress for:

- DSA
- DBMS
- Operating Systems
- Computer Networks
- OOP
- SQL
- Aptitude

### Daily Goals
- Add daily tasks
- Mark completed goals
- Progress tracking

### Placement Readiness Dashboard
Combined readiness score based on:

- GitHub activity
- LeetCode progress
- Study completion
- Aptitude preparation

---

## Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- FastAPI
- Python

### Database
- SQLite (currently)
- PostgreSQL (planned)

### APIs
- GitHub REST API
- GitHub Contributions API

---

## Project Structure

```bash
placement-prep-dashboard/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── database/
│   │   └── main.py
│   │
│   ├── requirements.txt
│
├── frontend/
│   ├── app/
│   │   └── page.tsx
│   ├── package.json
│
└── README.md
