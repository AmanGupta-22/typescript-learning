pop() method.........................................
function myPop(arr:number[]):number|undefined
{
   let lastelement=arr[arr.length-1];
    arr.length=arr.length-1;
    return lastelement;
    
}
let arr:number[]=[1,22,33,56];
console.log("removed element: "+myPop(arr));
console.log(arr);
