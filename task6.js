function myJoin(arr, separator = ",") {
  let result = "";

  for (let i = 0; i < arr.length; i++) {
    result += arr[i]; 
    if (i < arr.length - 1) {
      result += separator;
    }
  }

  return result;
}

console.log(myJoin([1, 2, 3], "-"));       
console.log(myJoin(["Hello", "world"], " ")); 
console.log(myJoin(["a", "b", "c"]));         
