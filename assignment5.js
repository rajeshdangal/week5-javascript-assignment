function sortArray(numbers, order) {
  let arr = numbers.slice();
  if (order === "asc") {
    arr.sort(function(a, b){ return a - b; });
  } else if (order === "desc") {
    arr.sort(function(a, b){ return b - a; });
  }
  return arr;
}

let nums = [5, 2, 8, 1, 9];
let asc = sortArray(nums, "asc");
let desc = sortArray(nums, "desc");

let msg = "Original: " + nums.join(", ") + "<br>";
msg += "Ascending: " + asc.join(", ") + "<br>";
msg += "Descending: " + desc.join(", ");

document.getElementById("print").innerHTML = msg;
console.log(asc, desc);
