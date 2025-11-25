require("dotenv").config();
const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log(" MongoDB connecté"))
  .catch((err) => console.error(" Erreur connexion MongoDB :", err));

// --- SCHEMA ---
const personSchema = new mongoose.Schema({
  name: String,
  age: Number,
  favoriteFoods: [String],
});

// --- MODEL ---
const Person = mongoose.model("Person", personSchema);

// --- FUNCTION 1 : create ---
async function createAndSavePerson() {
  try {
    const newPerson = new Person({
      name: "Akram",
      age: 20,
      favoriteFoods: ["Pizza", "Tacos"],
    });

    const saved = await newPerson.save();
    console.log("Personne enregistrée :", saved);
    return saved;
  } catch (err) {
    console.error("Erreur createAndSavePerson :", err);
  }
}

// --- FUNCTION 2 : find ---
async function findPeople() {
  try {
    const people = await Person.find({ name: "Akram" });
    console.log("Liste des personnes :", people);
    return people;
  } catch (err) {
    console.error("Erreur findPeople :", err);
  }
}

// --- EXPORT ---
module.exports = {
  createAndSavePerson,
  findPeople,
  Person,
};
