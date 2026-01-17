//***************VARIABLE IN JS****************
var myName = "Akshat Joshi !!!!";
var myAge = 22;
console.log("my name: " + myName + "\nmy age: " + myAge);

//****************DATATYPES IN JS*******************

// 7 PRIMITIVE DATA TYPES:
/*1*/ var myInt = 46;
console.log("Integer data type: " + myInt);

/*2*/ var myBigINt =
  34924837984798237487238472739472837489234789234237423874982n;
console.log("Big_Integer data type: " + myBigINt);

/*3*/ var myString = "asdf";
console.log("String data type: " + myString);

/*4*/ var myBool = true;
console.log("Boolean data type: " + myBool);

/*5*/ var myUndefined; //(if we dont assign the value to the variable it is undefined)
console.log("Undefined data type: " + myUndefined);

/*6*/ var myNUll = null; // the typeof of NULL is 'object' in js { typeof(null)--> object }
console.log("NULL data type: " + myNUll);

/*7*/ var mySymbol;
console.log("Symbol data type: " + mySymbol);

// 3 NON-PRIMITIVE DATA TYPES:
/*1*/ var myInt = 46;
console.log("Integer data type: " + myInt);

//*******************CONVERT STRING INTO NUMBER*************************************
//using '+' symbol
var strInt = "10";
console.log(typeof strInt); // output--> string
console.log(typeof +strInt); // output--> number

//using Number() constructor
var strInt2 = "6767";
console.log(typeof Number(strInt2));

//*******************CONVERT NUMBER INTO STRING**************************************
//using {+""} symbols
var intStr = 3390;
console.log(typeof (intStr + "")); //always put inside parentheses like this--> (intStr+"")

//using string() constructor
var intStr2 = 6767;
console.log(typeof String(intStr2));

//******************Truthy and falsy values in JS*************************************

// ? Truthy values are treated as true when used in conditions.
// 👉 true
// 👉 Any non-empty string ("hello", "0", "false")
// 👉 Any non-zero number (1, -1, 42)
// 👉 Arrays and objects, even if they are empty ([] , {})

// Example:
if ("hello") {
  console.log("This will run");
}

if ([]) {
  console.log("Empty array is truthy");
}

// ? Falsy values are treated as false in boolean contexts.
// 👉 false
// 👉 0 (zero)
// 👉 -0
// 👉 0n (BigInt zero)
// 👉 "" (empty string)
// 👉 null
// 👉 undefined
// 👉 NaN

// Example:
if (0) {
  console.log("This will NOT run");
}

if ("") {
  console.log("This will NOT run");
}

// Explicit boolean conversion
console.log(Boolean("hello")); // true
console.log(Boolean(0)); // false
console.log(!![]); // true

//*****************************ParseInt and ParseFloat*********************************

// ? parseInt() converts a value to an integer (whole number).
// 👉 Parses from left to right
// 👉 Stops at the first non-numeric character
// 👉 Can take a radix (base) as a second argument

// Examples:
parseInt("42"); // 42
parseInt("42px"); // 42
parseInt("3.14"); // 3
parseInt("101", 2); // 5 (binary)
parseInt("abc"); // NaN

// Common pitfall:
parseInt("08"); // 8 (always specify radix to be safe)

// ? parseFloat() converts a value to a floating-point number (decimal).
// 👉 Parses decimals
// 👉 Stops at the first invalid character
// 👉 Does NOT take radix

// Examples:
parseFloat("3.14"); // 3.14
parseFloat("3.14px"); // 3.14
parseFloat("10"); // 10
parseFloat("abc"); // NaN
parseFloat("10.5.3"); // 10.5

// ? Difference between parseInt() and parseFloat()
parseInt("12.99"); // 12
parseFloat("12.99"); // 12.99

//***************************NaN === NaN, why is it false?*************************************
// 👉 NaN means "Not-a-Number"
// 👉 NaN is the only JavaScript value that is NOT equal to itself
// 👉 This behavior follows the IEEE 754 standard

// Example:
NaN === NaN; // false
NaN == NaN; // false

// Correct way to check NaN:
Number.isNaN(NaN); // true
Number.isNaN(0 / 0); // true

// Wrong / unsafe checks:
isNaN("hello"); // true (string is coerced ❌)

// Safe check (recommended):
Number.isNaN("hello"); // false
Number.isNaN(0 / "text"); // true
