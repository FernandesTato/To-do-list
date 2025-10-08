const express = require("express")
const router = express.Router()
const controller = require("../controllers/userController.js")

router.post("/CreatingTask", controller.creatingTask)
router.get("/ListTasks", controller.listTasks)
router.put("/Update/:id", controller.updateTask)
router.delete("/Delete/:id", controller.deleteTask)

module.exports = router
