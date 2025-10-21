// Setting up express
const express = require("express");
const app = express();
const port = 8000;

// Loading the route handlers
const mainRoutes = require("./routes/main");

// Mounting the route handlers
app.use('/', mainRoutes);

// Start listening for http requests
app.listen(port,
     () => console.log(`Node server is running on port ${port}.
         Visit http://localhost:${port}`));