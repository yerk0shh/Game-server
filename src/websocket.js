const db = require("./db");
const WebSocket = require("ws");
const { v4: uuidv4 } = require("uuid");

const rooms = {
  demo_room: {
    players: [],
    state: "waiting",
    createdAt: Date.now()
  }
};

function setupWebSocket(server) {

  const wss = new WebSocket.Server({ server });

  wss.on("connection", (ws) => {

    console.log("Player connected");

    ws.on("message", async (message) => {

      const data = JSON.parse(message);

      // CREATE ROOM
      if (data.type === "create_room") {

        const roomId = uuidv4();

        rooms[roomId] = {
            players: [],
            state: "waiting",
            createdAt: Date.now()
        };

        ws.roomId = roomId;

        ws.send(JSON.stringify({
          type: "room_created",
          roomId
        }));
      }

      // JOIN ROOM
      if (data.type === "join_room") {

        const room = rooms[data.roomId];

        if (!room) {
          ws.send(JSON.stringify({
            type: "error",
            message: "Room not found"
          }));
          return;
        }

        room.players.push(ws);
        ws.roomId = data.roomId;

        ws.send(JSON.stringify({
          type: "joined_room",
          roomId: data.roomId
        }));
      }

      // PLAYER MOVE
      if (data.type === "move") {

        const room = rooms[ws.roomId];
        if (!room) return;

        room.players.forEach(player => {

          if (player !== ws) {

            player.send(JSON.stringify({
              type: "player_move",
              x: data.x,
              y: data.y
            }));

          }

        });

      }

      // FINISH MATCH
      if (data.type === "finish_match") {

        const room = rooms[ws.roomId];
        if (room) {
            room.state = "finished";
        }

        try {

          const match = await db.query(
            "INSERT INTO matches(room_id, finished_at) VALUES($1, NOW()) RETURNING id",
            [ws.roomId]
          );

          const matchId = match.rows[0].id;

          for (const player of data.results) {

            await db.query(
              "INSERT INTO match_results(match_id, player_name, score) VALUES($1,$2,$3)",
              [matchId, player.name, player.score]
            );

          }
          

          console.log("Match saved:", matchId);

        } catch (err) {
          console.error(err);
        }
        
        if (data.type === "start_game") {

            const room = rooms[ws.roomId];
            if (!room) return;

            room.state = "active";

            room.players.forEach(player => {
                player.send(JSON.stringify({
                    type: "game_started"
                }));
            });

        }   
      }

    });

    ws.on("close", () => {
      console.log("Player disconnected");
    });

  });

}

module.exports = setupWebSocket;
module.exports.rooms = rooms;