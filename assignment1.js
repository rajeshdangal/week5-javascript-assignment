// Fruits array
let fruits = ["apple", "banana", "orange", "grape", "kiwi"];

let output = "Fruits: " + fruits.join(", ") + "<br>";
output += "Length of Fruits: " + fruits.length + "<br>";
output += "Element at Index 2: " + fruits[2] + "<br>";
output += "Last Element of Fruits: " + fruits[fruits.length - 1] + "<br><br>";

// Vegetables array
let vegetables = [];
for (let i = 0; i < 3; i++) {
  let veg = prompt("Enter vegetable " + (i + 1) + ":");
  vegetables.push(veg);
}

output += "Vegetables: " + vegetables.join(", ") + "<br>";
output += "Length of Vegetables: " + vegetables.length;

document.getElementById("result").innerHTML = output;
console.log(fruits, vegetables);
