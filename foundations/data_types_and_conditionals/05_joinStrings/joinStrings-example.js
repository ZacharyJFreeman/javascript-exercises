let birthYear = 1947;
let thisYear = 1965;
let firstName = "Carlos";
let lastName = "Stevenson";

let greeting = "Hello! My name is " + firstName + " " + lastName + " and I am " + (thisYear - birthYear) + " years old.";

console.log(greeting);

module.exports = {
  greeting,
  birthYear,
  thisYear,
  firstName,
  lastName
}
