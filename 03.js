//  Calculate the sum of all numeric values in an object.
//  Input: {a: 10, b: 20, c: 'hello', d: 30}
// Output: 60 (sum of numeric values)

const sumOf = (sum) => { //sum={a: 10, b: 20, c: 'hello', d: 30}
    let add = 0
    for (const key in sum) {
        if (sum[key] !== '') {
            add = add + sum[key]
        }
        console.log(add);


    }
}

console.log(sumOf({ a: 10, b: 20, c: 'hello', d: 30 }));
