//  Write a function to find a key in an object based on its value.
//  Input: {a: 1, b: 2, c: 3, d: 2}
//  Output: 'b' (key for value 2)  

const obj = { a: 1, b: 2, c: 3, d: 2 }
const findVal = (val) => {
    for (const key in obj) {
        if (obj[key] === val) {
            return key
        }
    }

}
console.log(findVal(2));
//O(n)
