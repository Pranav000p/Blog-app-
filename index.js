
const express = require('express');
const app = express();

require("dotenv").config();
const PORT = process.env.PORT || 3000;
 
// Middleware
app.use(express.json());

const blogRoutes = require("./routes/blog")

// Use blog routes
app.use("/api/v1", blogRoutes);

//connect to the database
const connectDB = require('./config/database');
connectDB();


//start server
app.listen(PORT, () => {
  console.log(`Server started successfully at ${PORT}`);
});



//default route
app.get("/", (req,res) => {
    res.send ('this is homepage ')
})





