//rest :- destructuring & function parameters     (rhs)
//spread:- for combining all the values or elements    (lhs)

let arr = [10, 20 , 30, 40, 50, 60, 70, 80, 90, 100]
console.log(arr)
let [, , ...values]=arr; //rhs
console.log(values)

let obj = {x:10, y:20, z:30, a:90, b:100}
console.log(obj)
let {x,a,...others}=obj; // spread except x and a
console.log(others);

function total(...price){
    console.log(price)
    console.log(price.reduce((acc,val)=>acc+val));
}
total(54,52,5,48,55,52,566,685,55,52)

//spread:- for combining and copying

let arr1=[10,20]
let arr2=[30,40]
let arr3=[...arr1,...arr2]
let copy=[...arr3]
console.log(arr3);
console.log(copy);

// let obj1={id:1, name:"raj", id:2, name:"ram"}
// let obj2={id:3, name:"raj", id:4, name:"ram"}
// let obj3={id:5, name:"raj", id:6, name:"ram"}
// let obj4={...obj1,...obj3}
// console.log(obj4);
