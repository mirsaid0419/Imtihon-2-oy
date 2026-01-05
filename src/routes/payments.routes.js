import { Router } from "express";
import crud from "../controllers/main.controller.js";

const paymentsRouter=Router()

paymentsRouter
    .post("/payment",crud.create)
    .get("/payment",crud.getAll)

export default paymentsRouter