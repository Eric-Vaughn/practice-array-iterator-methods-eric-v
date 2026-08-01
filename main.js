/** Instructions
 * Complete each of the folowing tasks by writing code to manipulate the provided arrays. 
 * Your solution should only use the array methods covered in the lesson:
 * push(), pop(), unshift(), shift(), includes(), indedOf(), lastIndexOf(), concat(), slice(), splice(), sort(), and reverse()
 * Submit the final version of the arrays as specified after each task.
 */
// TASKS
// TASK 1: Adding and Removing Elements
let fruits = ["apple", "banana", "cherry"];
fruits.push("orange");
fruits.shift();
fruits.unshift("grape");

// Log final array
console.log(fruits);

// TASK 2: Query and Access
let colors = ["red", "blue", "green", "blue", "yellow"];
let includesBlue = false;
let firstIndexOfBlue;
let lastIndexOfBlue;

if (colors.includes("blue")) { includesBlue = true; }

firstIndexOfBlue = colors.indexOf("blue");
lastIndexOfBlue = colors.lastIndexOf("blue");

// Log [includesResult, firstIndex, lastIndex]
console.log(includesBlue, firstIndexOfBlue, lastIndexOfBlue);

// TASK 3: Combining Arrays
let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];
let allTeams = teamA.concat(teamB);

allTeams.push("Eve");

console.log(allTeams);

// TASK 4: Extracting and Splicing
let numbers = [10, 20, 30, 40, 50];
let middleNumbers = numbers.slice(1, 3);

numbers.splice(3, 2, 60, 70);

console.log("middleNumbers:", middleNumbers);
console.log("numbers:", numbers);

// TASK 5: Sorting and Reversing
let scores = [85, 70, 95, 60, 75];

scores.sort((a, b) => (a - b));
scores.reverse();

console.log(scores);