require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { getPool } = require("./db");

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/student", require("./routes/student.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/courses", require("./routes/courses.routes"));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || (err.name === "MulterError" ? 400 : 500)).json("حصل خطأ في السيرفر");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port} 🚀`));
getPool()
  .then(() => console.log("SQL Server connected ✅"))
  .catch(err => console.error("DB Error:", err.message));
