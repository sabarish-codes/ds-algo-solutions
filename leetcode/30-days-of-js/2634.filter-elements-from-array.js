/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var filter = function(arr, fn) {
    let k = 0;
    for(let i=0; i<arr.length; i++){
        if(fn(arr[i], i)) arr[k++] = arr[i];
    }
    arr.length = k;
    return arr;
};