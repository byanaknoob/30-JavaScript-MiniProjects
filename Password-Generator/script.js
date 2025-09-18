"use strict";

const passWordBox = document.getElementById("Password");
const button = document.getElementById("btn");
const copyBox = document.getElementById("copy");
const length = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "!@#$%^&*()_?><=-/.,|}{][";

const allChars = upperCase + lowerCase + number + symbol;

function createPassword() {
  let password = "";
  password += upperCase[Math.floor(Math.random() * upperCase.length)];
  password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
  password += symbol[Math.floor(Math.random() * symbol.length)];
  password += number[Math.floor(Math.random() * number.length)];

  while (length > password.length) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  passWordBox.value = password;
}

function copyPassword() {
  passWordBox.select();
  document.execCommand("copy");
}

button.addEventListener("click", createPassword);
copyBox.addEventListener("click", copyPassword);
