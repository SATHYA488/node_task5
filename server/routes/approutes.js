import express from "express"
import { createstud, deletedata, patchdata, putdata, stuapp } from "../controller/controller.js"

const approutes =express.Router()


approutes.get("/stud",stuapp)
approutes.post("/stud",createstud)
approutes.put("/stud/:id",putdata)
approutes.patch("/stud/:id",patchdata)
approutes.delete("/stud/:id",deletedata)

export default approutes


//http://localhost:5000/api/students/stud
//http://localhost:5000/api/students/stud/:id