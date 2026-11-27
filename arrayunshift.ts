//unshift method.....................
function myunshift(arr:number[],element:number):number
{
    for(let i=arr.length;i>0;i--)
    {
        arr[i]=arr[i-1]!;  // still confusion on this line
    }
    arr[0]=element;
    return arr.length;

}
let arr:number[]=[10,20,30];

console.log(myunshift(arr,5));
console.log(arr);
