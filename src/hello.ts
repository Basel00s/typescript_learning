function showData(name:string = "un",age:number,country?:string){
    return(`${name}-${age}-${country}`)
}
console.log(showData("basel",19))
function addAll(...nums:number[]){
    let res = 0;
    for (let i=0;i < nums.length;i++) {
        res  += nums[i]
        
    }

}
console.log(addAll(10,20,40,100))