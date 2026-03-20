const express = require("express");
const app = express();

const dataRoutes = require("./routes/dataRoutes");

app.use("/data", dataRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000 ");
});