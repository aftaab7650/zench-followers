const express = require("express");
const router = express.Router();

const {
    getServices,
    addService
} = require("../controllers/serviceController");

router.get("/", getServices);

router.post("/", addService);

module.exports = router;