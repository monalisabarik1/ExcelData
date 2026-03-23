require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const ExcelRoute = require("./Routes/excelRoutes");
app.use(express.json());
app.use(cors());

app.use('/api',ExcelRoute);

mongoose
.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected");
})
.catch(()=>{
    console.log("Failed to connect MongoDB")
})
const PORT =process.env.port || 3000;
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`)
});
