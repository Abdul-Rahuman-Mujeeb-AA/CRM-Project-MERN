const express = require('express')
const app=express()
const dotenv=require('dotenv')
dotenv.config()

const connectDB = require("./config/db");
connectDB()

const cors=require('cors')

const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");

const errorHandler = require("./middleware/errorHandler");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(errorHandler);

app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});