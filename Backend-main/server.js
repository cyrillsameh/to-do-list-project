const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");

dotenv.config({ path: path.resolve(__dirname, ".env") });

const app = express();

app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

connectDB();


const userRouter = require("./routes/user.routes");
const taskRouter = require("./routes/task.routes");

app.use("/users", userRouter);
app.use("/tasks", taskRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server is running on port ${PORT}`);
});
