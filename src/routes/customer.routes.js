import { Router } from "express";
import crud from "../controllers/main.controller.js"
const customerRouter=Router()

customerRouter
    .post("/customer",crud.create)
    .put("/customer/:id",crud.update)
    .get("/customer/:id",crud.getById)
    .get("/customer",crud.getAll)
    .delete("/customer/:id",crud.delete)

export default customerRouter