let numbers = [];
while (true) {
  let input = prompt("Enter a number (or 'done' to finish):");
  if (input === null || input.toLowerCase() === "done") break;
  numbers.push(Number(input));
}

let evens = [];
for (let n of numbers) {
  if (n % 2 === 0) {
    evens.push(n);
  }
}

let result = "Even Numbers: ";
if (evens.length > 0) {
  result += evens.join(", ");
} else {
  result += "None";
}

document.getElementById("show").innerHTML = result;
console.log(evens);
