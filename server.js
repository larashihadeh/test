const express = require("express");
const app = express();

app.use(express.json());

const logger = require("./middleware/logger");

app.use(logger);

const userRoutes = require("./routes/userRoutes");

app.use("/users", userRoutes);


app.listen(3000, () => {
  console.log("Server running on port 3000");
});