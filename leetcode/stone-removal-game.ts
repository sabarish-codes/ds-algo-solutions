function canAliceWin(n: number): boolean {
    let i = 10;
    while(i <= n){
        n -= i;
        i--;
    }
    return i%2==1;
};