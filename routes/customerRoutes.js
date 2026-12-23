const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/customerController");

router.post("/", ctrl.registerCustomer);
router.get("/:id", ctrl.getCustomer);

module.exports = router;