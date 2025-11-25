require("dotenv").config();
const {
  createAndSavePerson,
  findPeople,
} = require("./mongooseExercises");

async function runTests() {
  console.log("=== TEST CREATE ===");
  await createAndSavePerson();

  console.log("=== TEST FIND ===");
  await findPeople();

  console.log("Tests terminés !");
}

runTests();
