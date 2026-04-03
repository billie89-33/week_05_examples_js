// The common ways of JS conditionals
//
// 1. if
// 2. if...else
// 3. if...else if...else
// 4. ternary operator: condition ? valueIfTrue : valueIfFalse

// ---------------------------------------------------------------------------
//  1 ข้อนี้แสดง Free shipping unlocked! เพราะตรงเงื่อนไข ในเงื่อนไขต้องมากกว่าหรือเท่ากับ 1000 ถึงจะแสดงข้อความออกมา ถ้าไม่ตรงเงื่อนไง undefined จะไม่แสดงอะไรออกมา 
// ---------------------------------------------------------------------------
// Use a plain `if` when you only need to act on the true case.

const cartTotal = 1200;

if (cartTotal >= 1000) {
  console.log("Free shipping unlocked!");
}

// Note: the ternary operator always requires both a true AND a false branch.
// For one-sided checks like this, a plain `if` is the right choice.

// ---------------------------------------------------------------------------
// 2.1 const isLoggedInOne = false; มีค่าเป็น boolean คือ false  ใน if เรียกใช้ตัวประกาศเข้ามาใน if ถ้า isLoggedInOne เป็น true จะทำงานในบล็อกแรก
// แต่ถ้าเป็น false จะทำงานในบล็อก else แทน  ***แต่ในตัวที่ประกาศไว้มันเป็น false ดังนั้นจะทำงานในบล็อก else แทน และแสดงข้อความ Please log in before checkout ออกมา***
// ---------------------------------------------------------------------------

// 2.1 — if...else
const isLoggedInOne = false;

if (isLoggedInOne) {
  console.log("Proceed to checkout");
} else {
  console.log("Please log in before checkout");
}

// ---------------------------------------------------------------------------
// 2.2 เป็นรูปแบบย่อเหมือนกับข้อ 2.1 แต่ใช้เครื่องหมาย ? แทน if และ : แทน else ทำให้โค้ดสั้นลง แต่ยังคงความหมายเดิมอยู่ 
//     ข้อ นี้ตอบ Please log in before checkout เพราะ isLoggedInTwo มีค่าเป็น false ดังนั้นจะทำงานในบล็อก else แทน 
// และแสดงข้อความ Please log in before checkout ออกมา
// ---------------------------------------------------------------------------

// 2.2 — ternary (same logic, shorter) 
const isLoggedInTwo = false;

isLoggedInTwo
  ? console.log("Proceed to checkout")
  : console.log("Please log in before checkout");

// ---------------------------------------------------------------------------
// Example 3  ข้อนี้ มันจะตอบ Your order is on the way! 
//  เพราะตัวนี้  === ต้องเหมือนกันทั้ง "ค่า" และ "ชนิดของข้อมูล" Type
//  orderStatus === "shipped" มีค่าเป็น true เพราะ orderStatus มีค่าเป็น "shipped" และชนิดของข้อมูลก็เป็น string เหมือนกัน
//  ดังนั้นจะทำงานในบล็อก else if แทน และแสดงข้อความ Your order is on the way! ออกมา
// ---------------------------------------------------------------------------
// Use this when there are more than two possible outcomes.
// The ternary is not a good fit here — stick with if...else if...else.

const orderStatus = "shipped";

if (orderStatus === "processing") {
  console.log("Your order is being processed.");
} else if (orderStatus === "shipped") {
  console.log("Your order is on the way!");
} else if (orderStatus === "delivered") {
  console.log("Your order has been delivered.");
} else {
  console.log("Status unknown. Please contact support.");
}

// ---------------------------------------------------------------------------
// ข้อ 4.1 ผลที่ออกจะเป็น Shipping: FREE เพราะ cartTotalOne มีค่าเป็น 1200 ซึ่งมากกว่าหรือเท่ากับ 1000 ดังนั้นจะทำงานในบล็อก if แทน และแสดงข้อความ Shipping: FREE ออกมา
//   ถ้าเป็นผมจะเขียนconsole.log(`Shipping: ${shippingLabelOne}`); แบบนี้
// ---------------------------------------------------------------------------
// The most common real-world use of ternary: picking between two values
// to assign to a variable.

// 4.1 — if...else
const cartTotalOne = 1200;
let shippingLabelOne;

if (cartTotalOne >= 1000) {
  shippingLabelOne = "FREE";
} else {
  shippingLabelOne = "$9.99";
}

console.log("Shipping: " + shippingLabelOne);

// 4.2 — ternary (same logic, one line, variable can now be const)
// ข้อนี้ตอบ Shipping: FREE เพราะ cartTotalTwo มีค่าเป็น 1200 ซึ่งมากกว่าหรือเท่ากับ 1000 
// ดังนั้นจะทำงานในบล็อก true แทน และแสดงข้อความ Shipping: FREE ออกมา
// const shippingLabelTwo ที่ประกาศไว้เป็น const **เพราะค่าของ cartTotalTwo จะถูกกำหนด แทนที่เป็น shippingLabelTwo ไม่ว่าconsole.log จะถูกเปลี่ยน shippingLabelTwo อยู่ดี**
const cartTotalTwo = 1200;

const shippingLabelTwo = cartTotalTwo >= 1000 ? "FREE" : "$9.99";

console.log("Shipping: " + shippingLabelTwo);

// const is safer than let because it can't be accidentally reassigned later in the code.
// Switching to ternary isn't just shorter —
// it also lets you use the more protective keyword.
