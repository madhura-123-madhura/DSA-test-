// Write a JavaScript function that takes two sorted arrays as input and merges them into a single sorted array without using
//  built-in sorting functions. The function should maintain the sorted order. 
// Output : [1, 2, 3, 4, 5, 6, 7, 8] 
const arr1 = [1, 3, 5, 7];
const arr2 = [2, 4, 6, 8];
let arr = []
arr = [...arr1, ...arr2]
console.log(arr);


// O(1)