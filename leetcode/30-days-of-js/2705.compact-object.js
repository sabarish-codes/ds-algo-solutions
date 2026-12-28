/**
 * @param {Object|Array} object
 * @return {Object|Array}
 */
var compactObject = function(object) {
    const isArray = Array.isArray(object);
    let idx = 0;
    const obj = isArray ? [] : {};
    for(const key in object){
        let val = object[key];
        if((val && typeof val!=="object") || (val && !Object.keys(val).length)){
            const newKey = isArray ? idx++ : key;
            obj[newKey] = val;
            continue;
        }
        val = compactObject(val);
        if(Array.isArray(val)){
            const newKey = isArray ? idx++ : key;
            obj[newKey] = val;
            continue;
        }
        if(val!==null && typeof val==="object" && Object.keys(val).length){
            const newKey = isArray ? idx++ : key;
            obj[newKey] = val;
        }
    }
    return obj;
};