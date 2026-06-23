const arr = [1,2,3,4,5];

// map filter reduce higher order function in js

// function double(x){
//  return x*2;
// }
// const doubleArr = arr.map (double);
// map function transform each element and create new array

const doubleArr = arr.map((x) => x*2);

console.log("map funtion",doubleArr);


// filter function 

const arr2 = [3,5,6,2,7,8,9,16];

function getEvenNumber(x){
  return x%2 === 0;
}
const getEven = arr2.filter(getEvenNumber);

const getevenbyfilter = arr2.filter((x)=> x %2 === 0);
console.log("filter even number using arrow function ",getevenbyfilter);
console.log("filter even number",getEven)


// reduce function => it reduce array to one value
//by normal logic
const arr3 = [8,1,2,4,9,6,7,3];

function findSum(){
    let sum = 0;

    for(let i = 0; i< arr3.length;i++){
       sum = sum + arr3[i];
    }

    return sum;
}

const sumValue = findSum();
console.log("sum of all values",sumValue);

// use reduce function 
const genSum = arr3.reduce(function(acc , curr){
    acc = acc + curr;
    return acc;
},0)

console.log("gen sum by using reduce function",genSum)

// find max value

const findMaxVal = arr3.reduce(function(acc,curr){
    if(acc > curr){
        return acc;
    }else{
        return curr;
    }
},0);

console.log("find max using reduce function",findMaxVal);

// use all map filter reduce in one example array of object
const users = [
  { firstname: "John", lastname :"doe", age : 34 ,active: true },
  { firstname: "Alice",lastname :"trump", age : 75, active: false },
  { firstname: "Bob", lastname :"musk", age : 50, active: true },
  { firstname: "alia", lastname :"bhatt", age : 24, active: true }
];
 
const returnFullName = users.map(x => x.firstname + " " + x.lastname );

console.log("return full name",returnFullName);

