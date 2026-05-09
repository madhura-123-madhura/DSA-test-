//  Write a function to split an array into chunks of a given size. 
//  Input: [1, 2, 3, 4, 5],  
// Chunk size: 2  
// Output: [[1, 2], [3, 4], [5]]

const arr = [1, 2, 3, 4, 5]
console.log(arr);
let arrNew = []
let newArr = []
for (let i = 0; i < arr.length; i++) {
    if (arrNew.length < 2) {
        arrNew.push(arr[i])
    } else {
        newArr.push(arrNew)
    }
}
console.log("new arr", newArr);

//O(n)