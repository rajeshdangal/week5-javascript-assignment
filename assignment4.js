function sortArray(arr) {
  return arr.slice().sort(function(a, b){ return a - b; });
}

let numbers = [12, 5, 8, 3, 10];
let sorted = sortArray(numbers);

let txt = "Original: " + numbers.join(", ") + "<br>";
txt += "Sorted: " + sorted.join(", ");

document.getElementById("out").innerHTML = txt;
console.log(sorted);
