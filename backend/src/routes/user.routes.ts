import { Router } from "express";

const usersRoutes = Router();

usersRoutes.get("/", (req, res) => {
  res.json({ message: "List users" });
});

export default usersRoutes;