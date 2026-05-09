// 5 Write a JavaScript function that takes an object where keys are strings and values are numbers. The function should return the key with the highest value.
// const obj = {apple: 5, banana: 8,orange: 3};
// Expected Output: "banana"

const obj = { apple: 5, banana: 8, orange: 3 }

let arr = []
for (const key in obj) {
    [arr] = obj[key]
}






// const findLargest = (val) => {
//     for (const key in obj) {
//         if (obj[key] < val) {
//             console.log(key);
//         }
//     }
// }
// console.log(findLargest(3))
