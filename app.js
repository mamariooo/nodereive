const express = require('express');
const app = express();
const port = 3000;

// Middleware عشان نقرأ JSON
app.use(express.json());

// Route أساسي
app.get('/', (req, res) => {
  res.sendFile("./views/home.html",{root:__dirname});
  
}); 

// Start Server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

