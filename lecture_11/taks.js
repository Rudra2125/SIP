let n = 5;

for (let i = 1; i <= n; i++) {
    let x = "";

    for (let j = 1; j <= i; j++) {
        if(j%2 == 0){
            x += (10-i) + " ";
        }
        else{
            x += (i) + " ";
        }
    }
    for (let j = 1; j <= (n - i) * 4; j++) {
        x += " ";
    }
    for (let j = 1; j <= i; j++) {
        if(j%2 != 0){
            x += (10-i) + " ";
        }
        else{
            x += (i) + " ";
        }
    }
    console.log(x);
}
for (let i = n-1; i >= 1; i--) {
    let x = "";

    for (let j = 1; j <= i; j++) {
        if(j%2 != 0){
            x += (10-i) + " ";
        }
        else{
            x += (i) + " ";
        }
    }
    for (let j = 1; j <= (n - i) * 4; j++) {
        x += " ";
    }
    for (let j = 1; j <= i; j++) {
        if(j%2 == 0){
            x += (10-i) + " ";
        }
        else{
            x += (i) + " ";
        }
    }
    console.log(x);
}