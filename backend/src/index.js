import express from "express";
import taskRoutes from "./routes/task.js";

const app = express();
app.use(express.json());

app.use("/tasks", taskRoutes);

app.listen(3001, () => {
  console.log("Backend running on port 3001");
});
