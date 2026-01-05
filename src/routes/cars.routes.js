import { Router } from "express";
import crud from "../controllers/main.controller.js"
const carsRouter=Router()

carsRouter
    .post("/car",crud.create)
    .put("/car/:id",crud.update)
    .get("/car/:id",crud.getById)
    .get("/car",crud.getAll)
    .delete("/car/:id",crud.delete)

export default carsRouter