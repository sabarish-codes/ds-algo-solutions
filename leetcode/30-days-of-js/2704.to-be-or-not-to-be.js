/**
 * @param {string} val
 * @return {Object}
 */
var expect = function(val) {
    const obj = {};
    obj.toBe = function(a) {
        if(val !== a) throw new Error('Not Equal');
        return true;
    }
    obj.notToBe = function(b) {
        if(val === b) throw new Error('Equal');
        return true;
    }
    return obj;
};

/**
 * expect(5).toBe(5); // true
 * expect(5).notToBe(5); // throws "Equal"
 */