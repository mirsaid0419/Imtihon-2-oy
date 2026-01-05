import { Router } from "express";
import crud from "../controllers/main.controller.js"
const ordersRouter=Router()

ordersRouter
    .post("/order",crud.create)
    .put("/order/:id",crud.update)
    .get("/order/:id",crud.getById)
    .get("/order",crud.orderGetAll)
    .delete("/order/:id",crud.delete)

export default ordersRouter