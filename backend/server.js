const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// FORM RECEIVE ROUTE
app.post("/submit-form", (req, res) => {
 console.log("Form Received:");
  console.log("Name:", req.body.fullname); // frontend key ke saath match
  console.log("Email:", req.body.email);
  console.log("Message:", req.body.message); 
  console.log("Mobile:", req.body.mobile); 
  res.json({ message: "Form submitted successfully!" });
});

// SERVER START
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log("Server running on port" + PORT);
});