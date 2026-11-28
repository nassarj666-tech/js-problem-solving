/////////////////////// proplem-1////////////////////

// var name = window.prompt("hello what is Your name");
// var age = Number(window.prompt("hello what is Your age"));
// var bornYear = 2026 - age;
// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + bornYear);


/////////////////////// problem-2/////////////////////

// var egp = window.prompt("hello what is Your price in epg");
//  var USD = Number(egp/47.22).toFixed(2);
//  var EUR = Number(egp/54.35).toFixed(2);
//  var GBP = Number(egp/61.95).toFixed(2);
//  console.log (egp+ "EGP=" ,"$"+USD+"USD","€"+EUR+"eur","£"+GBP+"gbp" )


/////////////////////////problem-3////////////////////

// var checkNumber = Number(window.prompt("Enter your number"));
// if(checkNumber%2===0){
//     console.log(checkNumber+" is an even number")
// }
// else{
//     console.log(checkNumber+" is an odd number")
// }


/////////////////////////problem-4//////////////////////

// var time = -20 ;
// if (time >= 0 && time <= 11){
// console.log("Good afternoon!")
// }
// else if (time >= 12 && time <= 17) {
//     console.log("Good morning!")
// } 
// else if (time >= 18 && time <= 23) {
//     console.log(" Good evening!")
// } 
// else {
//     console.log(" wrong time")
// }


/////////////////////////////problem-5//////////////////////

// var score1 = Number(window.prompt("hello!Enter the score in subject1"));
// var score2 = Number(window.prompt("Enter the score in subject2"));
// var score3 = Number(window.prompt("Enter the score in subject3"));
// var avg = ((score1 + score2 + score3)/3).toFixed(2);
// if (avg>=50 && avg<=100) {
//  var Status = "pass"
// }
// else if(avg>=0 && avg<50){
//     var Status ="fail"
// }
// else{
//  var Status = "wrongValue";
// }
// console.log("Aevrage: "+avg , "Status: "+Status);


///////////////////////////problem-6//////////////////////////

// var num1 = Number(window.prompt("hello! Enter the first number"));
// var num2 = Number(window.prompt("Enter the second number"));
// var operator = window.prompt("Enter the operation (+, -, *, /)");
// var result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     console.log(num1 + " + " + num2 + " = " + result);
//     break;
//   case "-":
//     result = num1 - num2;
//     console.log(num1 + " - " + num2 + " = " + result);
//     break;
//   case "*":
//     result = num1 * num2;
//     console.log(num1 + " * " + num2 + " = " + result);
//     break;
//   case "/":
//     if (num2 === 0) {
//       console.log("Cannot divide by zero");
//     } else {
//       result = num1 / num2;
//       console.log(num1 + " / " + num2 + " = " + result);
//     }
//     break;
//   default:
//     console.log("operation not defined");
//     break;
// }



/////////////////////////problem-7///////////////////////

// var num = Number(window.prompt("Hello! Enter the number"));

// for (var i = 1; i <= 10; i++) {
//   console.log(num + " x " + i + " = " + (num * i));
// }



////////////////////////problem-8///////////////////////

// var result = "";
// for (var i = 2; i <= 10; i += 2) {
//   result = result + i;
// }
// console.log(result);

//////////////////////problem-9//////////////////////

// var fact =1;
//  for (var i=5; i>0; i-- ) {
//   fact =fact * i ;
//  }
//  console.log(fact);


///////////////////problem-10//////////////////////

// var n=1;
// while (n*n <= 50) {
//     n++
// }
// console.log(n);

////////////////////promlem-11////////////////////

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("after swaping: num1=",num1 ,"num2=",num2);


////////////////////promlem-12////////////////////

// var age = Number(window.prompt("hello! Enter your age: "));
// var hasTicket = window.prompt("Do you have a ticket?(yes/no)");

// if (age >= 18 || hasTicket === "yes") {
//   console.log("Access granted: true");
// } else {
//   console.log("Access granted: false");
// }



//////////////////////problem-13/////////////////////

// var num1 = Number(window.prompt("hello! Enter number1:"));
// var num2 = Number(window.prompt("hello! Enter number2:"));
// var num3 = Number(window.prompt("hello! Enter number3:"));

// if (num1 >= num2) {
//   if (num1 >= num3) {
//     console.log("Largest number is: " + num1);
//   } else {
//     console.log("Largest number is: " + num3);
//   }
// } else {
//   if (num2 >= num3) {
//     console.log("Largest number is: " + num2);
//   } else {
//     console.log("Largest number is: " + num3);
//   }
// }


////////////////////////problem-14//////////////////////

// var hours = Number(window.prompt("hello! Enter hourse work:"));
// var rate = Number(window.prompt("hello! Enter the rate:"));
// var overtime;
// if(hours>40){
// overtime = (hours-40)*1.5*rate;
// console.log("Regular",(40*rate),"overtime: ",overtime,"total: ",((40*rate)+overtime))
// }
// else {
//   overtime = 0;
//   console.log("Regular: " + (hours * rate) + ", Overtime: " + overtime + ", Total: " + (hours * rate));
// }



/////////////////////////problem-15////////////////////

// var weight = Number(window.prompt("Enter weight (kg):"));
// var height = Number(window.prompt("Enter height (m):"));

// var bmi = weight / (height * height);
// var category = "";

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "not defined";
// }

// console.log("BMI: "+ bmi.toFixed(2) + "_",category);


///////////////////problem-16/////////////////////

//  var amount = Number(window.prompt("hello! Enter the amount pls"));
//  var tax =(amount*0.10) ;
//  var discount;
//  if(amount>100){
//     var discount =(amount*0.05);
//  }
//  else{
//      discount =0;
//  }
//  var final =(tax + amount - discount);
//  console.log("Subtotal: ",amount, "Tax: ",tax,"Discount: ",discount,"Final: ",final);


////////////////////problem-17////////////////////

// var operation = Number(window.prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):"));
// var currentBalance = Number(window.prompt("Enter current balance:"));

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + currentBalance);
//     break;

//   case 2:
//     var withdrawAmount = Number(window.prompt("Enter amount to withdraw:"));
//     currentBalance = currentBalance - withdrawAmount;
//     console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
//     break;

//   case 3:
//     var depositAmount = Number(window.prompt("Enter amount to deposit:"));
//     currentBalance = currentBalance + depositAmount;
//     console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
//     break;

//   default:
//     console.log("Invalid operation");
// }


/////////////////////problem-18//////////////////

// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }


/////////////////////problem-19////////////////////

// var row = Number(window.prompt("Enter the num of rows pls"));
// for(i=1; i<=row;i++){
//     var stars = "";
//   for (var j = 1; j <= i; j++) {
//     stars = stars + "*";
//   }
//   console.log(stars);
// }

/////////////////////problem-20//////////////////

// var num = window.prompt("Enter the num pls");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }

// console.log("Sum of digits: " + sum);


