/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */
var flat = function (arr, n) {
    const res = [];
    for(let i=0; i<arr.length; i++){
        if(typeof arr[i]==="number" || n===0) res.push(arr[i]);
        else res.push(...flat(arr[i], n-1));
    }
    return res;
};