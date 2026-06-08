const express = require("express")
const router = express.Router()

const AdminController = require("../Controllers/AdminController/AdminController")

router.get("/get", AdminController.getSiswa)
router.get("/get/:id", AdminController.getSiswaById)
router.post("/create", AdminController.createSiswa)
router.put("/edit/:id", AdminController.editSiswa)
router.delete("/delete/:id", AdminController.deleteSiswa)

module.exports = router