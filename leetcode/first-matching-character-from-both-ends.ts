function firstMatchingIndex(s: string): number {
    let l=0, r=s.length-1;
    while(l <= r){
        if(s[l] === s[r]) return l;
        l++;
        r--;
    }
    return -1;
};