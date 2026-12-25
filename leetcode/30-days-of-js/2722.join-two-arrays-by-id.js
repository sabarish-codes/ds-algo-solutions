/**
 * @param {Array} arr1
 * @param {Array} arr2
 * @return {Array}
 */
var join = function(arr1, arr2) {
    const arr = [];
    arr1.sort((a,b) => a.id-b.id);
    arr2.sort((a,b) => a.id-b.id);
    let i=0, j=0;
    while(i<arr1.length && j<arr2.length){
        const a = arr1[i];
        const b = arr2[j];
        if(a.id < b.id){
            arr.push(a);
            i++;
        }
        else if(b.id < a.id){
            arr.push(b);
            j++;
        }
        else{
            for(const key in b) a[key] = b[key];
            arr.push(a);
            i++;
            j++;
        }
    }
    while(i < arr1.length){
        arr.push(arr1[i]);
        i++;
    }
    while(j < arr2.length){
        arr.push(arr2[j]);
        j++;
    }
    return arr;
};