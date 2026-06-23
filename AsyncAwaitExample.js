 const promise1 = new Promise((resolve , reject )=>{
     resolve("promised resolve value !!!")
 })

async function getData() {
    return promise1;
}

// now this p is allready promise so after .then it return resolved value
const getValue = getData();

//console.log(getValue); fom this we get promise , but if you want to get whole value then write .then

getValue.then((res) =>{ console.log(res)})  
 // this return value namste dev

 

// async function always return a promise
// await is keyword that only be used inside async function 
// await should write before promise that is going to be resolve


const p = new Promise((resolve, reject) => {

     resolve ("resolve promise using aysnc await !!")
    
})

async function handlePromise() {
    const newVal = await p;
    console.log(newVal);
}

handlePromise();
