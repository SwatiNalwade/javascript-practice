
// 1]Promise.all() resolves when all promises are fulfilled. If any promise rejects, it immediately rejects with that error.

const p1 = Promise.resolve("mat");
const p2 = Promise.resolve("book");
const p3 = Promise.resolve("pencile");

Promise.all([p1,p2,p3])
.then(result => console.log(result))
.catch(err => console.log(err))



const pa1 = Promise.resolve("mat");
const pa2 = Promise.reject("if one promise fail in all then it gives errAPI FAILED");
const pa3 = Promise.resolve("pencile");

Promise.all([pa1,pa2,pa3])
.then(result => console.log(result))
.catch(err => console.log(err))

// 2] Promise.allSetlled , waits for all promise to complete whether it succeed or fail
//Promise.allSettled() never fails. It waits for all promises and returns the status and result of each one.

const s1 = Promise.resolve("success");
const s2 = Promise.reject("fail");

Promise.allSettled([s1,s2])
.then( result => console.log(result))
.catch(err => console.log(err))


// use setTimeout to check time 
const ps1 = new Promise(( resolve, reject )=>{
    setTimeout(()=>{  resolve("ps1 success") },3000)
})

const ps2 = new Promise((resolve , reject ) =>{
    setTimeout(() =>{ reject("ps2 failed")}, 1000)
})

const ps3 = new Promise((resolve , reject) =>{
    setTimeout(() => { resolve("ps3 success")} , 2000)
})

Promise.all([ps1,ps2,ps3]).then((res) =>{
   console.log(res)
}).catch((err) =>{
    console.error(err)
})

Promise.allSettled([ps1,ps2,ps3]).then((res) =>{
   console.log(res)
}).catch((err) => {
   console.log(err)
})