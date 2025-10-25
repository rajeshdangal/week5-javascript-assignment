let numbers = [];

for (let i = 0; i < 5; i++) {
  let num = Number(prompt("Enter number " + (i + 1) + ":"));
  numbers.push(num);
}

let text = "Numbers: " + numbers.join(", ") + "<br>";

let search = Number(prompt("Enter a number to search:"));
if (numbers.includes(search)) {
  text += "Number " + search + " is found in the array.<br>";
} else {
  text += "Number " + search + " is not found in the array.<br>";
}

numbers.pop();
text += "Updated Numbers: " + numbers.join(", ") + "<br>";

numbers.sort(function(a, b) { return a - b; });
text += "Sorted Numbers: " + numbers.join(", ");

document.getElementById("output").innerHTML = text;
console.log(numbers);
