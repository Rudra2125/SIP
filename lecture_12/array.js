// using Array Literal
let fruits=["Apple","Banana","Mango"];

// Using Array Constructor
let fruit= new Array("Apple","Banana","Mango","Lichi","Watermelon");

// length of array
console.log(fruit.length);

// push
fruit.push("watermelon");
console.log(fruit);

//pop
fruit.pop("watermelon");
console.log(fruit);

// unshift
fruit.unshift("vishal");
console.log(fruit);

//shift
fruit.shift();
console.log(fruit);

//includes
console.log (fruit.includes("Mango"));
console.log (fruit.includes("watermelon"));

//indexof
console.log(fruit.indexOf("Mango"));

//join
console.log(fruit.join(""));

//slice
console.log(fruit.slice(1,3));

//splice
console.log(fruit.splice(1,4));