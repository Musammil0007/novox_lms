const express= require("express");
const app= express();
const mongoose= require("mongoose");
const userRouter= require("./routers/userRouter");
const dotenv= require("dotenv");
dotenv.config();
app.use(express.json())
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

app.use(express.json());
app.use("/user", userRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});