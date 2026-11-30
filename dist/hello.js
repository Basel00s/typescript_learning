"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function showData(name = "un", age, country) {
    return (`${name}-${age}-${country}`);
}
console.log(showData("basel", 19));
function addAll(...nums) {
    let res = 0;
    for (let i = 0; i < nums.length; i++) {
        res += nums[i];
    }
}
console.log(addAll(10, 20, 40, 100));
//# sourceMappingURL=hello.js.map