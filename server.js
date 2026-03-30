import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

const userCollection = mongoose.model("User", userSchema);

// MongoDB Connection
(async () => {
  let mongo = await mongoose.connect(
    "mongodb+srv://pavany77:9k5MZn1Zjlq9D13C@clusteryp.g13k7ho.mongodb.net/Trainee",
  );
  console.log(mongo.connection.host);
})().then(() => console.log("MongoDB connected"));

// MongoDB Connection

// Routes/{Create User}
app.post("/create-user", async (req, res) => {
  const userData = req.body;
  const createdUser = await userCollection.create(userData);
  res.json(createdUser);
});

// READ User
app.get("/get-users", async (req, res) => {
  const userData = await userCollection.find();
  res.json(userData);
});

// READ Single User(ID)
app.get("/get-single-user", async (req, res) => {
  const userData = await userCollection.findById({ _id: req.query._id });
  res.json(userData);
  console.log(userData);
});

// READ Single User(NAME)
app.get("/get-single-user-by-name", async (req, res) => {
  console.log(req.body);
  const userData = await userCollection.findOne({ name: req.body.name });
  res.json(userData);
  console.log(userData);
});

app.put("/update-user", async (req, res) => {
  const userData = await userCollection.findByIdAndUpdate(
    { _id: req.query._id },
    req.body,
    { returnDocument: "after" },
  );
  res.json(userData);
});

app.delete("/delete-user", async (req, res) => {
  const userData = await userCollection.findByIdAndDelete(req.query);
  res.json(userData);
});

// Start server
const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Server running on port http://localhost:${PORT}`),
);
