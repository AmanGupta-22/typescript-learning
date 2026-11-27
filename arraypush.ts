// push method ...... ...................
function mypush(arr:number[], element:number):number
{
    arr[arr.length]=element;
    return arr.length;

}
let arr:number[]=[1,2,3,4];
let length:number =mypush(arr,5);
console.log(arr);
console.log(length);
