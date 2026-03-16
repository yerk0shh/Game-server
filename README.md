# 🎮 Gaming Server – Multiplayer Backend (Midterm Project)

## 📌 Project Description

This project implements a **multiplayer game backend server** using **Node.js, WebSocket, and PostgreSQL**.

Players can connect to the server, create game rooms, join rooms, send movement updates in real time, and store match results in a database. The server also provides REST APIs for leaderboard statistics and server monitoring.

The goal of the project is to demonstrate **real-time multiplayer server architecture**.

---

# 🏗 Architecture

Client applications communicate with the backend using **WebSocket** for real-time gameplay and **REST API** for statistics and monitoring.

Client
↓
WebSocket Server (Node.js)
↓
Game Rooms
↓
PostgreSQL Database

---

# ⚙ Technologies Used

* Node.js
* Express.js
* WebSocket (`ws`)
* PostgreSQL
* UUID
* pg (PostgreSQL driver)

---

# 📂 Project Structure

```
gaming-server-midterm
│
├── src
│   ├── server.js
│   ├── websocket.js
│   ├── db.js
│   │
│   ├── routes
│   │   ├── leaderboard.js
│   │   └── rooms.js
│
├── migrations
│   └── init.sql
│
├── README.md
├── API_SPEC.md
└── TEAM_DIVISION.md
```

---

# 🗄 Database Schema

### players

Stores player accounts.

| column     | type      |
| ---------- | --------- |
| id         | SERIAL    |
| username   | TEXT      |
| created_at | TIMESTAMP |

---

### matches

Stores completed matches.

| column      | type      |
| ----------- | --------- |
| id          | SERIAL    |
| room_id     | TEXT      |
| started_at  | TIMESTAMP |
| finished_at | TIMESTAMP |

---

### match_results

Stores player scores.

| column      | type    |
| ----------- | ------- |
| id          | SERIAL  |
| match_id    | INTEGER |
| player_name | TEXT    |
| score       | INTEGER |

---

# 🚀 Installation

Clone repository

```
git clone https://github.com/yerk0shh/Game-server
```

Enter project directory

```
cd gaming-server-midterm
```

Install dependencies

```
npm install
```

---

# 🐘 Database Setup

Create database

```
CREATE DATABASE game_server;
```

Run migration

```
psql -U postgres -d game_server -f migrations/init.sql
```

---

# ▶ Running the Server

Start backend server

```
node src/server.js
```

Server will start on:

```
http://localhost:3000
```

---

# 🌐 REST API

## Health Check

```
GET /health
```

Response:

```
{
 "status": "ok",
 "uptime": 123
}
```

---

## Leaderboard

```
GET /leaderboard
```

Returns top players sorted by total score.

Example:

```
[
 { "player_name": "player1", "total_score": 15 },
 { "player_name": "player2", "total_score": 10 }
]
```

---

## Active Rooms

```
GET /rooms
```

Example:

```
[
 {
  "id": "room123",
  "players": 2,
  "state": "active"
 }
]
```

---

# 🔌 WebSocket Events

### Create Room

```
{
 "type": "create_room"
}
```

Server response

```
{
 "type": "room_created",
 "roomId": "uuid"
}
```

---

### Join Room

```
{
 "type": "join_room",
 "roomId": "uuid"
}
```

---

### Player Movement

```
{
 "type": "move",
 "x": 120,
 "y": 80
}
```

Broadcasts player position to other players in the same room.

---

### Finish Match

```
{
 "type": "finish_match",
 "results": [
   { "name": "player1", "score": 10 },
   { "name": "player2", "score": 5 }
 ]
}
```

Results are saved in PostgreSQL.

---

# 🎮 Game Room State Machine

Rooms have three states:

```
waiting → active → finished
```

waiting – players join room
active – game started
finished – results saved

---

# 📊 Leaderboard Query

Leaderboard is calculated using SQL aggregation:

```
SELECT player_name, SUM(score) as total_score
FROM match_results
GROUP BY player_name
ORDER BY total_score DESC;
```

---

# 👨‍💻 Author

Midterm Project – Backend Development

Student: *Bissen Yerkebulan*
