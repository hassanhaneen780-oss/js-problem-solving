
/* question 1 */
// Name = window.prompt("enter your name");
// age = window.prompt("enter your age");
// console.log("Hello " + Name + "! You are " + age + " years old and you were born around " + (2023 - age));


/* question 2 */
// amount = window.prompt("enter amount in egp");
// console.log(Number(amount)+"EGP = "+"  "+(Number(amount)/47.22)+"USD" +"  "+(Number(amount)/54.35)+"EUR" +"  "+ (Number(amount)/61.95)+"GBP") ;



/* question 3 */
// var num=window.prompt("enter a number");
// if(Number(num)%2==0){
//     console.log("even number");
// } else {
//     console.log("odd number");
// }



/* question 4 */
// var time = window.prompt("enter the time in 24 hour format");
// if (Number(time) >= 0 && Number(time) < 12) {
//     console.log("Good Morning");
// } else if (Number(time) >= 12 && Number(time) < 17) {
//     console.log("Good Afternoon");
// } else if (Number(time) >= 17 && Number(time) < 23) {
//     console.log("Good Evening");
// } else {
//     console.log("time not valid");
//             }

/* question 5 */
// var score1=window.prompt("enter score 1");
// var score2=window.prompt("enter score 2");
// var score3=window.prompt("enter score 3");
// var status;
// var average=(Number(score1)+Number(score2)+Number(score3))/3;
// if ( average>=50){
//    var status="pass";
// }else if(average<50){
//    var status="fail";
// }else{
//     var status="not valid";
// }

// console.log("average = "+average +" status=" + status);



/* question 6 */

// var num1 = window.prompt("enter number 1");
// var num2 = window.prompt("enter number 2");
// var operator = window.prompt("enter operator");
// console.log( Number(num1)+operator+Number(num2) + " = " + eval(Number(num1)+operator+Number(num2)) );

/* question 7 */
// var num=window.prompt("enter a number");
// for(var i=1;i<=10;i++){
//     console.log(num+" * "+i+" = "+(Number(num)*i));
// }

/* question 8 */

// for(var i=1;i<=10;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }



/* question 9 */

// var num = 1;

// for (var i = 5; i >= 1; i--) {
//   num *= i;
// }

// console.log(num); 


/* question 10 */

//  var n = 1;

// while (n * n <= 50) {
//   n++;
// }

// console.log(n); 


/* question 11 */
// var a = Number(prompt("Enter the first number:"));
// var b = Number(prompt("Enter the second number:"));



// a = a + b;
// b = a - b;
// a = a - b;

// console.log("After swap: a =", a, ", b =", b);


/* question 12 */
// var age= window.prompt("enter your age");
// var hasticket= window.prompt("do you have a ticket? (yes/no)");
// if (Number(age) >= 18 || hasticket === "yes") {
//     console.log("Access granted: true");
// }else{
// console.log("Access granted: false");
// }



/* question 13 */
// var num1 = window.prompt("enter number 1");
// var num2 = window.prompt("enter number 2");
// var num3 = window.prompt("enter number 3");

// if (Number(num1) > Number(num2) && Number(num1) > Number(num3)) {
//         console.log("the largest number is " + num1);
// }else if(Number(num2) >Number(num1)&&Number(num2) >Number(num3)){
//     console.log("the largest number is " + num2)
// }else{
//    console.log( "the largest number is " + num3)

// }

/* question 14 */
// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));

// var regular;
// var overtime;

// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
// } else {
//   regular = hours * rate;
//   overtime = 0;
// }

// var total = regular + overtime;

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);


/* question 15 */
// var weight = Number(prompt("Enter weight (kg):"));
// var height = Number(prompt("Enter height (m):"));

// var bmi = weight / (height * height);

// var category;

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);


/* question 16 */

// var amount = Number(prompt("Enter purchase amount:"));

// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }

// var final = amount + tax - discount;

// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final);


/* question 17 */
//  var balance = Number(prompt("Enter current balance:"));
// var operation = Number(prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):"));

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + balance);
//     break;

//   case 2: {
//     var amount = Number(prompt("Enter amount to withdraw:"));
//     balance -= amount;
//     console.log("Withdrew $" + amount + ". New balance: $" + balance);
//     break;
//   }

//   case 3: {
//     var amount = Number(prompt("Enter amount to deposit:"));
//     balance += amount;
//     console.log("Deposited $" + amount + ". New balance: $" + balance);
//     break;
//   }

//   default:
//     console.log("Invalid operation");
// }


/* question 18 */
// for (var i = 1; i <= 100; i++) {
//   if (i % 15 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }


/* question 19 */
// var rows = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {
//   var line = "";

//   for (var j = 1; j <= i; j++) {
//     line += "*";
//   }

//   console.log(line);
// }
/* question 20 */

// var num = prompt("Enter a number:");

// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }

// console.log("Sum of digits: " + sum);