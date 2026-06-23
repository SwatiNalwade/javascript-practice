const removeDublicates = (array)=>{
   let uniqueArr = [];

   for(let i = 0;i<array.length -1 ; i++){
    if(uniqueArr.indexOf(array[i]) == -1){
      uniqueArr.push(array[i]);
    }
   }
   console.log(uniqueArr)

   return uniqueArr;
}

removeDublicates([1,2,3,4,5,6,3,3,4,5,1]);


setTimeout(function(){
  alert("set time out by 2000 msec")
},2000)