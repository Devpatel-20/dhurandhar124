# Task 4 – Firebase Content Delivery System

## Overview
A feature-rich content system built with React + Firebase.

## Setup

```bash
cp .env.example .env
# Fill in your Firebase config in .env

npm install
npm run dev
```

## Firebase Collections

### `tiles` collection
```
Field         Type      Notes
─────────────────────────────────────────────────
title         string    Displayed on card
description   string    Short description
type          string    "image" or "video"
imageUrl      string    Firebase Storage URL (type=image)
videoId       string    YouTube video ID (type=video)
likes         number    Starts at 0
order         number    Sort order (ascending)
```

## Routes
- `/`       — Content grid (Home)
- `/admin`  — Admin panel (add tiles)

## Features
| Feature | Description |
|---------|-------------|
| Skeleton loading | 6 skeleton cards while fetching |
| Error handling | Error banner + retry button |
| Search | Filters tiles by title |
| Modal | Full detail view; YouTube iframe embed |
| Likes | Atomic Firestore increment; optimistic UI |
| Dark mode | CSS variable toggle; persisted to localStorage |
| Admin panel | Form to add image/video tiles to Firestore |
| Responsive | Mobile-first CSS grid layout |
