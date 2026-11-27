// ============== Question 1 ==============
// var name = prompt("Enter your name");
// var age = prompt("Enter your age");
// console.log("Hello "+ name +"! You are "+ age +" years old and you were born around " + (2026-age));


// ============== Question 2 ==============
// var current = prompt();
// console.log(current + " EGP = $"+ (Number(current)/47.22).toFixed(2) + " USD, €" + (Number(current)/54.35).toFixed(2) + " EUR, £" + (Number(current)/61.95).toFixed(2) + " GBP")


// ============== Question 3 ==============
// var number = Number(prompt());
// if (number%2==0){
//     console.log(number + " is an even number");
// } else {
//     console.log(number + " is an odd number")
// }


// ============== Question 4 ==============
// var number = Number(prompt());
// if (number>=0 && number<=11){
//     console.log("Good morning!");
// } else if (number>=12 && number<=17) {
//     console.log("Good afternoon!");
// }else{
//     console.log("Good evening!");
// }


// ============== Question 5 ==============
// var score1 = Number(prompt());
// var score2 = Number(prompt());
// var score3 = Number(prompt());
// var avg = ((score1+score2+score3)/3).toFixed(2);


// if (avg >= 50){
//     console.log("Average: "+avg+", Status: Pass");
// }else{
//     console.log("Average: "+avg+", Status: Fail");
// }


// ============== Question 6 ==============
// var num1 = Number(prompt());
// var num2 = Number(prompt());
// var op = prompt();

// switch (op) {
//     case "+":
//         console.log(`${num1} ${op} ${num2} = ${num1+num2}`);
//         break;
//     case "-":
//         console.log(`${num1} ${op} ${num2} = ${num1-num2}`);
//         break;
//     case "/":
//         console.log(`${num1} ${op} ${num2} = ${num1/num2}`);
//         break;
//     case "*":
//         console.log(`${num1} ${op} ${num2} = ${num1*num2}`);
//         break;
// }


// ============== Question 7 ==============
// var num = Number(prompt());

// for (var i=1; i<=10; i++) {
//     console.log(`${num} x ${i} = ${num*i}\n`)
// }


// ============== Question 8 ==============
// for (var i=2; i<=10; i++) {
//     if (i%2==0){
//         console.log(i);
//     }
// }


// ============== Question 9 ==============
// var fact = 1;
// for (var i=2; i<=5; i++) {
//     fact *= i;
// }
// console.log(fact)


// ============== Question 10 ==============
// var n=1;
// while (n*n <= 50) {
//     n++;
// }
// console.log(n);


// ============== Question 11 ==============
// var num1 = Number(prompt());
// var num2 = Number(prompt());

// num1 += num2;
// num2 = num1 - num2;
// num1 -= num2;

// console.log(`After Swapping: num1=${num1}, num2=${num2}`)


// ============== Question 12 ==============
// var age = Number(prompt());
// var ticket = prompt();

// console.log(`Access granted: ${age>=18 || ticket=="yes"}`)


// ============== Question 13 ==============
// var num1 = Number(prompt());
// var num2 = Number(prompt());
// var num3 = Number(prompt());

// if (num1 >= num2) {
//     if (num1 >= num3) {
//         console.log(`Largest number is: ${num1}`)
//     }else{
//         console.log(`Largest number is: ${num3}`)

//     }
// }else if (num2 >= num1) {
//     if (num2 >= num3) {
//         console.log(`Largest number is: ${num2}`)
//     }else{
//         console.log(`Largest number is: ${num3}`)

//     }
// }


// ============== Question 14 ==============
// var hours = Number(prompt());
// var rate = Number(prompt());
// var Overtime;
// var salary;

// if (hours > 40) {
//     Overtime = (hours - 40) * rate * 1.5;
//     salary = 40 * rate;
//     console.log(`Regular: $${salary}, Overtime: $${Overtime}, Total: $${salary + Overtime}`)
// } else {
//     salary = rate * hours;
//     console.log(`Regular: $${salary}, Overtime: $${0}, Total: $${salary}`)
// }


// ============== Question 15 ==============
// var weight = Number(prompt());
// var height = Number(prompt());

// var bmi = (weight/(height**2)).toFixed(2);
// console.log(`BMI: ${bmi} - `)

// if (bmi < 18.5){
//     console.log("Underweight")
// }else if (bmi >= 18.5 && bmi <= 24.9){
//     console.log("Normal weight")   
// }else if (bmi >= 25 && bmi <= 29.9){
//     console.log("Overweight")   
// }else {
//     console.log("Obese")      
// }


// ============== Question 16 ==============
// var amount = Number(prompt());
// var tax = 0.1;
// var discount = 0.05;

// if (amount > 100){
//     console.log(`Subtotal: $${amount}, Tax: $${amount*tax}, Discount: $${amount*discount}, Final: $${(amount+(amount*tax)) - (amount*discount)}`)
// }else{
//     console.log(`Subtotal: $${amount}, Tax: $${amount*tax}, Discount: $${0}, Final: $${amount+(amount*tax)}`)
// }


// ============== Question 17 ==============
// var op = prompt();
// var amount;
// var currentBalance;

// switch (op) {
//     case "1":
//         currentBalance = Number(prompt());
//         console.log(`Your balance is: $${currentBalance}`);
//         break;
//     case "2":
//         amount = Number(prompt());
//         currentBalance = Number(prompt());
//         console.log(`Withdrew $${amount}. New balance: $${currentBalance - amount}`);
//         break;
//     case "3":
//         amount = Number(prompt());
//         currentBalance = Number(prompt());
//         console.log(`Deposited $${amount}. New balance: $${currentBalance + amount}`);
//         break;
// }


// ============== Question 18 ==============
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz ");
//     }
//     else if (i % 3 == 0) {
//         console.log("Fizz ");
//     }else if (i % 5 == 0) {
//         console.log("Buzz ");
//     }else {
//         console.log(`${i} `);
//     }
// }


// ============== Question 19 ==============
// var rows = Number(prompt());
// for (var i=0; i<=rows; i++){
//     for (var j=rows-i; j<rows; j++){
//         console.log("*");
//     }
//     console.log("\n");
// }


// ============== Question 20 ==============
// var rows = Number(prompt());
// for (var i=0; i<=rows; i++){
//     for (var j=i+1; j<=rows; j++){
//         console.log(" ");
//     }
//     for (var j=rows-i; j<rows; j++){
//         console.log("*");
//     }
//     console.log("\n");
// }
















