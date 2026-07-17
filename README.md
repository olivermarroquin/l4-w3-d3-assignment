# Assignment 1 - React + Flask Message Board

## Overview

A simple full-stack message board built with React and Flask.

Users can:

- View messages
- Add new messages

Messages are stored in memory while the Flask server is running.

---

## Technologies

- React (Vite)
- Flask
- Flask-CORS
- JavaScript
- Python

---

## Setup

### Backend

```bash
cd backend
source .venv/bin/activate
python app.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## API Endpoints

### GET

```
GET /api/messages
```

Returns all messages.

### POST

```
POST /api/messages
```

Creates a new message.

Example request body:

```json
{
  "name": "Oliver",
  "message": "Hello!"
}
```
