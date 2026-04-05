const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/placementDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const Student = mongoose.model("Student", {
  name: String,
  company: String
});

// Add data
app.post("/add", async (req, res) => {
  const data = new Student(req.body);
  await data.save();
  res.send("Saved");
});

// Get data
app.get("/students", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// Delete
app.delete("/delete/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

// Update
app.put("/update/:id", async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

// Run server
app.listen(3000, () => console.log("Server running on 3000"));

// Clear all data when server starts
mongoose.connection.once("open", async () => {
  await mongoose.connection.db.collection("students").deleteMany({});
  console.log("Old data cleared ✅");
});