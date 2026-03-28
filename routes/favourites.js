const express = require("express");
const pool = require("../db");
const verifyToken = require("../middleware/auth");

const router = express.Router();


// 1. Add Favourite
router.post("/", verifyToken, async (req, res) => {
  try {
    const { property_name } = req.body;

    if (!property_name) {
      return res.status(400).json({ error: "Property name required" });
    }

    const result = await pool.query(
      "INSERT INTO favourites (user_id, property_name) VALUES ($1, $2) RETURNING *",
      [req.user.id, property_name]
    );

    res.status(201).json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


//  2. Get My Favourites
router.get("/", verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM favourites WHERE user_id=$1",
      [req.user.id]
    );

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


//  3. Delete Favourite
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    // IMPORTANT: ensure user owns it
    const result = await pool.query(
      "DELETE FROM favourites WHERE id=$1 AND user_id=$2 RETURNING *",
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Favourite not found" });
    }

    res.json({ message: "Deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;