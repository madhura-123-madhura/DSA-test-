//  Write a function to find and return unique elements in an array
// Input: [1, 2, 2, 3, 4, 4, 5]
//  Output: [1, 2, 3, 4, 5]  

const findUnique = (arg) => {
    let num = []
    for (let i = 0; i < arg.length; i++) {
        if (arg[i] !== num[i]) {
            console.log(num);

        }
        else {
            num.push(arg[i])
        }
    }
    return num
}

console.log(findUnique([1, 2, 2, 3, 4, 4, 5]));
