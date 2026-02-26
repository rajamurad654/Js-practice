// Table of 10 
for(i=1; i<=10; i++){
    console.log(`5 x ${i} = ${5 * i}`);  
}

//  Print numbers 1-10 using for loop
for(j=1; j<=10; j++){
    console.log(j);  
}

// Age Eligibility
let age=8;
if(age>=18){
    console.log('You can vote');    
}
else{
    console.log('you cannot vote');
    
}

// Grade checker
// let marks=40;
// if(marks>=80){
//     console.log('Grade A');    
// }
// else if(marks>=70){
//     console.log('Grade B');    
// }
// else if(marks>=60){
//     console.log('Grade C');
// }
// else if(marks>=50){
//     console.log('Grade C');
// }
// else{
//     console.log('Fail');
// }

let marks = 85; // Aap yahan koi bhi number likh sakte hain

switch (true) {
    case (marks >= 90):
        console.log("Grade: A");
        break;
    case (marks >= 80 ):
        console.log("Grade: B");
        break;
    case (marks >= 70 ):
        console.log("Grade: C");
        break;
    case (marks >= 60):
        console.log("Grade: D");
        break;
    default:
        console.log("Fail");
}
//  Task 5: Even or Odd 
 let x=6;
 if(x%2==0){
    console.log('Even');   
 }
 else{
    console.log('odd');  
 }

//  Task 1:Create variables for
let name='murad';
let ages=21;
let isStudent=true;
console.log(`My name is ${name}.i am ${ages}years old.student :${isStudent}`);


// Task 2: Data Type Checker 
// Create variables of these types: 
var a='jawad';
console.log(typeof a);

let no=3;
console.log(typeof no);

let b;
console.log(typeof b);

let carmodel=null;
console.log(typeof carmodel);

let ispassed=true;
console.log(typeof ispassed);


// Task 3: Simple Calculator 
// Create two number variables:
let n1=10;
let n2=5;
console.log(`Addition : ${n1+n2} `);
console.log(`Subtraction : ${n1-n2} `);
console.log(`Mutiplication : ${n1*n2} `);
console.log(`Division : ${n1/n2} `);

// Task 4: Temperature Converter 
// Create a variable for temperature in Celsius. 
// Convert it to Fahrenheit using formula:

// 1. Celsius variable banana
let celsius = 30; 
// 2. Formula lagana: (C * 9/5) + 32
let fahrenheit = (celsius * 9 / 5) + 32;

// 3. Dono values print karna
console.log(`Temperature in Celsius: ${celsius}°C`);
console.log(`Temperature in Fahrenheit: ${fahrenheit}°F`);











