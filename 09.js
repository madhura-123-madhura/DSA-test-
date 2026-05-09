//  Write a function called sumArray that takes an array of object as an argument and returns the sum of all the numbers. Note: only use reduce function  
// Input: [{cashback: 10},{cashback:5},{cashback:7}]  Output: 17  Explanation: sum of all cashback is 17  

const arr = [{ cashback: 10 }, { cashback: 5 }, { cashback: 7 }]
let sum = 0
for (let i = 0; i < arr.length; i++) {
    let obj = arr[i]
    for (const key in obj) {
        sum = sum + obj[key]
    }
}
console.log(sum);

//O(n)
