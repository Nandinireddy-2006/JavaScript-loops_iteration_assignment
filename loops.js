// JavaScript loops & Iteration asssignment
//section 1: programming questions
//question 1:fizzbuzz
for(let i=1;i<=50;i++){
    if(i%3===0 && i%5===0){
         console.log("FizzBuzz");                                                                                         
     }
     else if(i%3===0){
         console.log("Fizz");
     }
     else if(i%5===0){
         console.log("Buzz");
     }
    else{
   console.log(i);
   }
 }

//question 2:Greatest common divisor(GCD)
let num1=31;
let num2=54;
let gcd=0;
for(let i=1;i<=num1 && i<=num2;i++){
        if(num1%i===0  && num2%i===0){
        gcd=i;
    }
}
console.log("The GCD of " + num1 + " and " + num2 + " is " + gcd);

//quetion 3:sum of multiples
let sum=0;
for(let i=1;i<50;i++){
    if(i%3===0 || i%5===0){
        sum+=i;
    }
}
console.log("The sum of all multiples of 3 and 5 below 50 is..."+sum);

//question 4:pattern printing(nested loops)
//pattern 1
for(let i1=5;i1>=1;i1--){
    let row=" ";
    for(let j1=1;j1<=i1;j1++){
        row+=" * ";   
    }
    console.log(row);
}

//Pattern 2:floyd's triangle
let num=1;
for(let i2=1;i2<=5;i2++){
    let row="";
    for(let j2=1;j2<=i2;j2++){
        row+=num+" ";
        num++;
    }
    console.log(row);
}

//Pattern 3:
let n1=1
for(let i3=5;i3>=1;i3--){
    let row="";
    for(let j3=1;j3<=i3;j3++){
        row+=n1+" ";
        n1++;
    }
    console.log(row);
}

//Pattern 4:
for(let i4=1;i4<=5;i4++){
    let row="";
    for(let j4=1;j4<=5-i4;j4++){
        row+="1";
    }
    for(let j4=1;j4<=2*i4-1;j4++){
        row+="*";
    }
    for(let j4=1;j4<=5-i4;j4++){
        row+="1";
    }
    console.log(row);
}

//Pattern 5:
for(let i5=1;i5<=5;i5++){
    let row="";
    for(let j5=1;j5<=5-i5;j5++){
        row+=" ";
    }
    for(let j5=1;j5<=2*i5-1;j5++){
        row+="*";
    }
    console.log(row);
}

//question 5: advanced loop conditions
for(let m=1;m<=1000;m++){
    let result="";
    if(m%2===0){
        result+="Foo";
    }
    if(m%3===0){
        result+="Fizz";
    }
    if(m%5===0){
        result+="Buzz";
    }
    if(m%7===0){
        result+="Bar";
    }
    if(result===""){
        console.log(m);
    }
    else{
        console.log(result);
    }
}

//section 2:Practice and conceptual tasks
//task 1: print "hello world" 10 times
for(let n=1;n<=10;n++){
    console.log("Hello World");
}

//task 2:
for(let x=10;x<=50;x++){
    if(x%10===0){
        console.log(x);
    }
}

//task 3:
for(let i=0;i<5;i++){
  const name="Sindhura";
  console.log(i);
}
console.log(i);
//output: 0 1 2 3 4 
//Reference error: i is not identified
//Explanation:"let" has block scope,it means the variable "i" is available only inside the block where it is declared.Here, "i" cannot be accessed outside the block   

//task 4:
for(var i=0;i<5;i++){
    console.log(i);
}
console.log(i);
//output: 0 1 2 3 4 5
//explanation:in task 3-we use let and in task 4-we use var."var" is function-scoped,not block-scped
//the loop stops when i<5 becomes false at that point,i is 5.Since var allows access outside the loop,the last console.log(i) prints 5

//task 5:
for(let i=1;i<=5;i++){
    console.log("5 x "+ i +" = " + (5*i));
}

//task 6:
let pattern="";
for(let i=1;i<=5;i++){
    pattern+="*";
}
console.log(pattern);

//task 7:
for(let i=1;i<=4;i++){
    let pattern="";
    for(let j=1;j<=i;j++){
        pattern+="*";
    }
    console.log(pattern);
}

//task 8:
for(let i=1;i<=4;i++){
    let pattern="";
    for(let j=1;j<=4;j++){
        pattern+="*";
    }
    console.log(pattern);
}

//task 9:
for(let i=1;i<=8;i++){
    let pattern="";
    for(let j=1;j<=i;j++){
        pattern+=j;
    }
    console.log(pattern);
}

//task 10:
for(let i=1;i<=9;i++){
    let pattern="";
    for(let j=9;j>=10-i;j--){
        pattern+=j;
    }
    console.log(pattern);
}

//task 11:
for(let i=5;i>=1;i--){
    let pattern="";
    for(let j=1;j<=i;j++){
        pattern+=j;
    }
    console.log(pattern);
}

//task 12:
for(let i=1;i<=5;i++){
    let pattern="";
    for(let j=1;j<=5-i;j++){
        pattern+="1";
    }
    for(let k=1;k<=i;k++){
        pattern+="8";
    }
    console.log(pattern);
}

//task 13:
let number="";
for(let i=0;i<=8;i++){
    let result="8".repeat(i+1);
    console.log(number + (i===0?"0":"") + " * 9 + " + (8-i) + " = " + result);
    number=number+(9-i);
}

//task 14:
let number1 = "";
for (let i = 1; i <= 9; i++) {
    number1 = number1 + i;
    let result = Number(number1) * 8 + i;
    console.log(number1 + " x 8 + " + i + " = " + result);
}

//task 15:
for (let i = 1; i <= 6; i++) {
    console.log(i, 10 - i, 2 * (i - 1));
}

//section 3:extra questions
//1.sum of numbers
let sum1 = 0;
for (let i = 1; i <= 100; i++) {
    sum1 = sum1 + i;
}
console.log(sum1);

//2.factorial
let y = 5;
let fact = 1;
for (let i = 1; i <= y; i++) {
    fact = fact * i;
}
console.log(fact);

//3.count the digits
let n2 = 90817;
let count = 0;
while (n2 > 0) {
    count++;
    n2 = Math.floor(n2 / 10);
}
console.log(count);

//4.reverse of a number
let k= 1234;
let reverse = 0;
while (k > 0) {
    let digit = k % 10;
    reverse = reverse * 10 + digit;
    k = Math.floor(k / 10);
}
console.log(reverse);

//5.prime number
let p = 29;
let isPrime = true;
for (let i = 2; i < num; i++) {
    if (p % i === 0) {
        isPrime = false;
        break;
    }
}
if (isPrime) {
    console.log("Prime");
} else {
    console.log("Not Prime");
}