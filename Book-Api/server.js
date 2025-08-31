const express = require("express");
require("dotenv").config();
//! Express instance
const app = express();
const PORT = process.env.PORT || 4000;

//!importing modules [routers, db]
const bookRouter = require("./routes/booksRoutes");
const connectDB = require("./config/dbConnect");

//! connect DB
connectDB();
//!Middleware
app.use(express.json()); //pass json data
app.use("/api/v1/books", bookRouter);

//!start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT} !`);
});
