const express = require("express");
const router = express.Router();

const { rooms } = require("../websocket");

router.get("/", (req, res) => {

  const list = Object.keys(rooms).map(id => ({
    id,
    players: rooms[id].players.length,
    state: rooms[id].state
  }));

  res.json(list);

});

module.exports = router;