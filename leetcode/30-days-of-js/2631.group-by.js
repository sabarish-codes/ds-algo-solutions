/**
 * @param {Function} fn
 * @return {Object}
 */
Array.prototype.groupBy = function(fn) {
    const obj = {};
    for(const i of this){
        const key = fn(i);
        if(!(key in obj)) obj[key] = []; // obj[key] = obj[key] || []
        obj[key].push(i);
    }
    return obj;
};

/**
 * [1,2,3].groupBy(String) // {"1":[1],"2":[2],"3":[3]}
 */