import express from "express";

const router = express.Router();

// Dummy task list
router.get("/", (req, res) => {
  res.json([
    { id: 1, type: "labeling", reward: 0.1 },
    { id: 2, type: "ranking", reward: 0.2 },
  ]);
});

router.post("/submit", (req, res) => {
  const { taskId, score } = req.body;

  res.json({
    success: true,
    message: "Task submitted",
    reward: score * 0.01,
  });
});

export default router;
