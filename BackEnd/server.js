require("dotenv").config();
const express = require("express");
const { default: mongoose } = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRouter = require("./Routes/AuthRoute");
const userRouter = require("./Routes/UserRoute");
const passwordChangeRouter = require("./Routes/PasswordChange");

const app = express();

const PORT = process.env.PORT || 3000;

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log(`Mongo Connection Successful`);
  } catch (error) {
    console.log(`Error in connection : ${error}` );
  }
}

connectDB();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// app.get('/', (req, res) => {
//   res.json({ message: 'Home Page' });
// });

app.use('/', authRouter);
app.use('/', userRouter);
app.use('/', passwordChangeRouter);
  
app.listen(PORT, () => console.log("Server is running on "+PORT));