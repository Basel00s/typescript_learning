let showMsg = true;
let x :number= 10;
function showDetails(name: string, age: number, salary: number) {
    if (showMsg == true) {
        return(`hello${name},age${age},salary is${salary}`);
    }
    else{
        return("nothing")
    }
}
console.log(showDetails("osama",40,50000))
