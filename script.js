const PassGeneration = (PassLen, Uppercase, Lowercase, Symbols, Numbers) => {
  const LowercaseChar = "qwertyuiopasdfghjklzxcvbnm";
  const UppercaseChar = "QWERTYUIOPASDFGHJKLZXCVBNM";
  const SymbolsChar = "!@#$%^&*()_+?:>";
  const NumbersChar = "0123456789";

  let Password = "";
  let allowedCharacters = "";

  allowedCharacters += Uppercase ? UppercaseChar : "";
  allowedCharacters += Lowercase ? LowercaseChar : "";
  allowedCharacters += Symbols ? SymbolsChar : "";
  allowedCharacters += Numbers ? NumbersChar : "";

  // console.log(allowedCharacters);

  if (PassLen <= 0) {
    return ` ---->[the password must include atleast 1 character!]<-------`;
  }
  if (allowedCharacters.length === 0) {
    return `----->[please select atleast one set of character to be true, if you want to generate your password!]<-----`;
  }

  for (let i = 0; i<PassLen; i++) {
    let randomValue = Math.floor(Math.random() * allowedCharacters.length);
    Password += allowedCharacters[randomValue];
  }

  return Password;
};

passwordLength = 10;
capitalLetter = true;
smallLetters = true;
symbols = true;
numbers = true;

const Password = PassGeneration(
  passwordLength,
  capitalLetter,
  smallLetters,
  symbols,
  numbers,
);
console.log(`The generated Password is ${Password}`);
