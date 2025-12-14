function isEmpty(value) {
  return value === null || value.trim() === "";
}

// 1. Full Name
let fullName;
do {
  fullName = prompt("Enter your Full Name:");
  if (isEmpty(fullName)) {
    alert("Full Name cannot be empty.");
  }
} while (isEmpty(fullName));

// 2. Email Address
let email;
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

do {
  email = prompt("Enter your Email Address:");
  if (isEmpty(email)) {
    alert("Email Address cannot be empty.");
  } else if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    email = "";
  }
} while (isEmpty(email));

// Password + Confirm Password 
let password, confirmPassword;

do {
  // Enter password
  do {
    password = prompt("Enter your Password (minimum 6 characters):");
    if (isEmpty(password)) {
      alert("Password cannot be empty.");
    } else if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      password = "";
    }
  } while (isEmpty(password));

  // Confirm password
  confirmPassword = prompt("Confirm your Password:");

  if (password !== confirmPassword) {
    alert("Passwords do not match. Please re-enter your password.");
    password = "";          // force re-entry of password
    confirmPassword = "";   // reset confirmation
  }

} while (password === "");

// Age
let age;
do {
  age = prompt("Enter your Age:");
  age = Number(age);

  if (isNaN(age)) {
    alert("Age must be a number.");
    age = "";
  } else if (age < 18) {
    alert("You must be at least 18 years old.");
    age = "";
  }
} while (age === "");

// Success!
alert(
  "Registration Successful!\n\n" +
  "Name: " + fullName + "\n" +
  "Email: " + email + "\n" +
  "Age: " + age
);
