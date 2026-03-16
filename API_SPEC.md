# API Specification – Gaming Server

## Base URL

```text
http://localhost:3000
```

---

# REST API

## 1. Health Check

Checks if the server is running.

**Endpoint**

```text
GET /health
```

**Response**

```json
{
  "status": "ok",
  "uptime": 123.45
}
```

**Description**

Returns server health status and uptime in seconds.

---

# 2. Leaderboard

Returns top players ranked by total score.

**Endpoint**

```text
GET /leaderboard
```

**Response**

```json
[
  {
    "player_name": "player1",
    "total_score": 20
  },
  {
    "player_name": "player2",
    "total_score": 15
  }
]
```

**Description**

Leaderboard is calculated using aggregated scores from `match_results`.

SQL logic:

```sql
SELECT player_name, SUM(score) as total_score
FROM match_results
GROUP BY player_name
ORDER BY total_score DESC
LIMIT 10;
```

---

# 3. Active Rooms

Returns list of active game rooms.

**Endpoint**

```text
GET /rooms
```

**Response**

```json
[
  {
    "id": "room123",
    "players": 2,
    "state": "active"
  }
]
```

**Description**

Shows all active game rooms currently stored in the server memory.

Room states:

```text
waiting
active
finished
```

---

# WebSocket API

WebSocket is used for **real-time multiplayer communication**.

Connection example:

```text
ws://localhost:3000
```

---

# 1. Create Room

Creates a new game room.

**Client message**

```json
{
  "type": "create_room"
}
```

**Server response**

```json
{
  "type": "room_created",
  "roomId": "uuid"
}
```

**Description**

Creates a new game room and returns its unique ID.

---

# 2. Join Room

Allows a player to join an existing room.

**Client message**

```json
{
  "type": "join_room",
  "roomId": "uuid"
}
```

**Server response**

```json
{
  "type": "joined_room",
  "roomId": "uuid"
}
```

**Description**

Adds player to the specified game room.

---

# 3. Player Movement

Sends player position updates.

**Client message**

```json
{
  "type": "move",
  "x": 100,
  "y": 200
}
```

**Server broadcast**

```json
{
  "type": "player_move",
  "x": 100,
  "y": 200
}
```

**Description**

Server broadcasts player position updates to other players in the same room.

---

# 4. Start Game

Starts the match in a room.

**Client message**

```json
{
  "type": "start_game"
}
```

**Server broadcast**

```json
{
  "type": "game_started"
}
```

**Description**

Changes room state from `waiting` to `active`.

---

# 5. Finish Match

Ends the match and saves results.

**Client message**

```json
{
  "type": "finish_match",
  "results": [
    {
      "name": "player1",
      "score": 10
    },
    {
      "name": "player2",
      "score": 5
    }
  ]
}
```

**Description**

Server stores match results in PostgreSQL database.

Tables used:

* matches
* match_results

---

# Game Room State Machine

Each room has a state:

```text
waiting → active → finished
```

waiting – players join
active – game started
finished – results saved

---

# Error Handling

Example error response:

```json
{
  "type": "error",
  "message": "Room not found"
}
```

Errors are returned when:

* room does not exist
* invalid request data
