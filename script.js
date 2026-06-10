// 1) Even or Odd

const check = (num) => {
    if(num%2==0)
        return "Even";
    else
        return "Odd";
}
console.log(check(0));


// 2) Result Evaluator — Pass or Fail

function result(mark){
    if(mark>=0 && mark<=100){
        if(mark>=50)
            return "Pass";
        else
            return "Fail";
    }
    else{
        console.log("Invalid marks");
        return null;
    }
}
let resultMarks = result(120);
console.log(resultMarks);


// 3) Maximum Finder — Largest of Three Numbers

const finder = (num1, num2, num3) =>{
    if(num1>=num2 && num1>=num3)
        return num1;
    else if(num2>=num3)
        return num2;
    else
        return num3;
}
const maxValue = finder(5, 3, 8);
console.log(maxValue);


// 4) Accumulator — Sum from 1 to N

function accumulator(num){
    let sum = 0;

    for(let i=1;i<=num;i++){
        sum+=i;
    }
    return sum;
}
let totalSum = accumulator(10);
console.log(totalSum);


// 5) Multiplication Table Generator

function mul(num){
    for(let i=1;i<=10;i++){
        console.log(num+" * "+i+" = "+i*num);
    }
}
let mulResult = mul(3);


// 6) Digit Counter — Number Length Finder

function digitCounter(num){
    let count = 0;

    while(num!=0){
        count++;
        num = Math.floor(num/10);
    }
    console.log(count);
    
}
digitCounter(10000);


// 7) Number Reverser

function reverseNumber(num){
    let rev = 0;

    while(num!=0){
        let l = num%10;
        rev = rev*10+l;
        num = Math.floor(num/10);
    }
    console.log(rev);
}
reverseNumber(91);


// 8) Factorial Engine

function factorial(num){
    let fact = 1;
    for(let i=1;i<=num;i++){
        fact = fact * i;
    }
    console.log(fact);
}
factorial(1);


// 9) Prime Validator

function isPrime(num){
    let count = 0;

    for(let i=1;i<=num;i++){
        if(num%i==0)
            count++;
    }
    if(count==2)
        return true;
    else
        return false;
}
let res = isPrime(2);
console.log(res);


// 10) Pattern Builder — Star Triangle

function printPattern(num){
    
    for(let i=1;i<=num;i++){
        let print = "";
        for(let j=1;j<=num;j++){
            
            if(j<=i)
                print = print + "* ";
        }
        console.log(print);
    }
}
printPattern(4);