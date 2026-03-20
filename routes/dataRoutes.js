const express = require("express");
const router = express.Router();

const { getData, getDataPromise } = require("../controller/dataController");

// async/await route
router.get("/", getData);

// promise route
router.get("/promise", getDataPromise);

module.exports = router;