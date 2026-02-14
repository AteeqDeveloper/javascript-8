let guess = 0;
const winNum = 5;
let count = 0;
let countAttempt = 0
let totalAttempt = 3;

while(countAttempt !== totalAttempt){
    guess = +prompt(`Please enter num b/w 1 to 10 ${totalAttempt} leftgig`)
    count++;
    console.log(count);
    

    if (guess !== winNum) {
        alert("Try Again")
    } else if (guess === winNum) {
        alert("You Won")
    }

    totalAttempt--;


    }


    
