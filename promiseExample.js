// create promise ,use promise chain and Error handling 

const myPromise = new Promise((resolve,reject) => {

    let success = false;
    if(success) {

       resolve("done with promise");

    } else{
      
        reject("API failed")

    }
        
})

//how to consume promise

myPromise
.then(result =>{
    console.log("API Successfull")
})
.catch(error =>{
    console.log("API failed")
})

