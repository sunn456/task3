
function myIncludes(array, value) {
    for (let i = 0; i < array.length; i++) {
      if (array[i] === value) {
        return true; 
      }
    }
    return false;
  }
  console.log(myIncludes([1, 2, 3], 2)); 
  console.log(myIncludes([1, 2, 3], 5)); 
  