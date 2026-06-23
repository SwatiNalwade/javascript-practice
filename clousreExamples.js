// function x(a){   

//     function y(){
//         console.log(a);
//     }

//     return y;
// }

// const value = x(500);
// console.log(value);
// value();

// function makeAdder(x){

//   return function addValue(y){
//     return x+y;
//   }
  
// }

// const add5 = makeAdder(5);
// console.log(add5(10))

// setTimeout + clousre

// function x() {

//     for (var i = 1; i <= 5; i++) {
//         setTimeout(function () {
//             console.log(i);
//         } , i * 1000)

//     }

//     console.log("Namste Javascript")

// }

// x();

// callback ft event listerner and use of clousre

// function attachEventListerner(){
//    let count = 0;

// document.getElementById("btn").addEventListener("click", function(){
//     console.log("button clicked",++ count )
// }) 
// }

// attachEventListerner();
function attachClosure(){
for(var i = 0;i<=3;i++){

    function closeX(x){
       setTimeout(function(){
        
        console.log("function called after 2000 milli second",x)
         },2000);
    
    }

  closeX(i);  
}

}

attachClosure();
