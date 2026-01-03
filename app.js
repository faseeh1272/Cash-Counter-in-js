
// CASH COUNTER 
// Required denominatiions  
// Ask the user about total bill
// Ask user for payment
// if user has paid, more than billed amount, return remainings but
// If returns are 5rs, instead return 1 chocolate
// if returns are 7rs, return 1 chocolate, 2rs
// if returns are 10rs, return 2 chocolate
// Chocolate is worth of 5rs

let bill = +prompt("Enter the bill amount");

let cash = +prompt("Enter the cash amount");
 
 
if(cash > bill){
   let returns = cash - bill;
   alert("Return amount:" + returns + " rs ");
    //  alert("Return amount: " + returnAmount + " rs");
   if(returns === 5){
       alert("Return 1 chocolate");
   }else if (returns === 7){
      alert("Return 1 chocolate and 2rs")
   }else if (returns === 10){
         alert("Return 2 chocolates");
   }else{
    alert("Return amount:" + returns + " rs ");
   }
}else if(cash === bill){
    alert("No retuns needed, thank you!");
}else{
    alert("cash is less then bill, please pay the full amount");
}

 


