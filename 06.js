//  Write a JavaScript function that takes an array as input and returns an object where the keys are the unique elements from the array, and the values represent the number of times each element appears in the array.
//  const arr = ["apple", "banana", "apple", "orange", "banana", "apple"];
// Output :  { apple: 3,banana: 2,orange: 1} 

const newObj = (arr) => {
    let obj = {}
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === obj[arr[i]]) {
            obj[arr[i]]
        }

        console.log(obj);
    }
}

console.log(newObj(["apple", "banana", "apple", "orange", "banana", "apple"]));
