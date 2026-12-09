import express from "express";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasksByUserId,
  updateTask,
} from "#db/queries/tasks";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";

const router = express.Router();
export default router;

router.use(requireUser);

router.get("/", async (req, res, next) => {
  try {
    const tasks = await getTasksByUserId(req.user.id);
    res.send(tasks);
  } catch (err) {
    next(err);
  }
});

router.post("/", requireBody(["title", "done"]), async (req, res, next) => {
  try {
    const { title, done } = req.body;
    const task = await createTask(title, done, req.user.id);
    res.status(201).send(task);
  } catch (err) {
    next(err);
  }
});

router.param("id", async (req, res, next, id) => {
  try {
    const task = await getTaskById(id);
    if (!task) return res.status(404).send("Task not found.");
    req.task = task;
    next();
  } catch (err) {
    next(err);
  }
});

router.put("/:id", requireBody(["title", "done"]), async (req, res, next) => {
  try {
    if (req.task.user_id !== req.user.id) {
      return res.status(403).send("Forbidden");
    }
    const { title, done } = req.body;
    const updatedTask = await updateTask(req.task.id, title, done);
    res.send(updatedTask);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (req.task.user_id !== req.user.id) {
      return res.status(403).send("Forbidden");
    }
    await deleteTask(req.task.id);
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});
