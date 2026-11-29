// Generics

// function identiy(val:any) {
//     return val
// }

// const val = identiy(20)
// const val = identiy("Hello World")
// console.log(val.toUpperCase()) // Error

// Solution: Generics
// Convention: Angle Brekits me <T> likhta ha mostly
function identiy<T>(data: T): T {
  return data;
}

let result = identiy<number>(200);
console.log(result);

let result2 = identiy<string>("Arslan King");
console.log(result2);

let result3 = identiy<boolean>(true);
console.log(result3);

let result4 = identiy<string[]>(["Apple", "Mango", "Banana", "Orange"]);
console.log(result4);

// Constrains
function identityWithConstraints<T extends string | number>(data: T): T {
  return data;
}

let res = identityWithConstraints<number>(100); // OK
let res2 = identityWithConstraints<string>("King"); // OK
// let res3 = identityWithConstraints<boolean>(true) // Error: Type 'boolean' does not satisfy the constraint 'string | number'.

function getFirstElem<T>(arr: T[]) {
  return arr[0];
}

console.log(getFirstElem(["Apple", "Mango"]));
console.log(getFirstElem([100, 200]));


// Pair
function pair<T, U>(key:T, value:U): [T, U] {
    return [key, value]
}


console.log(pair("name", "Arslan"));


function getLength<T extends {length: number}>(data: T): number {
    return data.length
}

console.log(getLength("WhereThereIsAwILLThereIsAWay"))
console.log(getLength(["Apple", "Mango", "Orange"]))
// console.log(getLength(10)) // Error