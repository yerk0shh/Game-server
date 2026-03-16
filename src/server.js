const express = require("express");
const http = require("http");
const setupWebSocket = require("./websocket");

const leaderboard = require("./routes/leaderboard");
const roomsRoute = require("./routes/rooms");

const app = express();
app.use(express.json());

// REST API routes
app.use("/leaderboard", leaderboard);
app.use("/rooms", roomsRoute);

// health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime()
  });
});

app.get("/", (req, res) => {
  res.send("Gaming Server is running");
});

const server = http.createServer(app);

// WebSocket
setupWebSocket(server);

const PORT = 3000;

server.listen(PORT, () => {
  console.log("Server started on port", PORT);
});