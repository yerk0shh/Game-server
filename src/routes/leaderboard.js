const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {

  try {

    const result = await db.query(`
      SELECT player_name, SUM(score) as total_score
      FROM match_results
      GROUP BY player_name
      ORDER BY total_score DESC
      LIMIT 10
    `);

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }

});

module.exports = router;