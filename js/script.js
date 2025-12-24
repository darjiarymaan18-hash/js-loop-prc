// 01 find number of digit in a num.



let num = 153;
let count = 0;
while (num > 0){
    let digit = num%10;
    count++;
    num=(num-digit)/10;

}
document.write("Number of digits: " + count + "<br>");



//  02 find sum  of frist and  last digit of a number

 let number = Number(prompt("Enter a number: "));
let lastDigit = number % 10;

while (number >= 10) {
    let digit = number % 10;
    number = (number - digit) / 10;
}

document.write("fisrt digit  " + number + "<br>");
document.write("last digit  " + lastDigit + "<br>");





//  03- find sum  of first and last digit of a number


let number1 = Number(prompt("Enter a number: "));

let lastDigit1 = number1 % 10;

while (number1 >= 10) {
    let digit = number1 % 10;
    number1 = (number1 - digit) / 10;
}

sum = lastDigit1 + number1;

document.write("Sum of first and last digit: " + sum);



// 04-find a revarse of a number

let num2 = Number(prompt("Enter a number: "));
let reverse = 0;
 while (num2 > 0){
    let digit = num2 %10;
    reverse = reverse * 10 + digit;
    num2 = (num2-digit) / 10;
}

document.write("reverse of the number:" + reverse);

// 05-factorial of a  number

let num3 = Number(prompt("Enter a number: "));
let factorial = 1;
for (let i = 1; i <= num3; i++) {
    factorial = factorial * i;
}
document.write("Factorial of the number: " + factorial);


// 06-fibonacci series


let n = number (prompt("enter the num of terms: "));
let a=0; b=1 ;
for (let i=1; i<-n; i++){
    Documentwrit0e(a +  "<br>");
    let nextTera = a + b ;
    a=b;
    b= nextTerm;
}



// 7- prime number

let num4 = Number(prompt("enter the number:"));
flag=true;

if (num4 == 0 ||  num4==1 ){
 document.write(num4 + "is not a prime number");

}

for (let i=2; i<=num4 / 2; i++){
   while(num4 % i==0){
     flag=false;
     break;
   }
}



// 08-prime-fact

let num5 = Number(prompt("Enter a number: "));

for (let i = 2; i <= num5; i++) {
    while (num5 % i == 0) {
        document.write(i + "<br>");
        num5 = num5 / i;
    }
}




// 8 prime-fact

let num8 = Number (prompt("enter a number:"));

for (let i=2; i<=num8; i++){;
    while (num8 % i==0){
      document.write(i + "<br>");
      num8=num8/i;     
    }

}

//9-Armstrong_number

let num9 = Number(prompt("Enter a number to check"));
let sum9 = 0;
let a9 = num9;

while (a9 != 0){
   let digit = a9 % 10;
   sum9 = sum9 + (digit * digit * digit);
   a9 = (a9 - digit) / 10;
   
}

if (sum9 === num9){
   document.write(num9 + "is Armstrong");
} else{
   Document.write(num9 + "is Not Armstrong");
}  

