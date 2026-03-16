const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "game_server",
  password: "Eb197273?",
  port: 5432,
});

module.exports = pool;