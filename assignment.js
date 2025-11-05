let xx=28;
if (xx<0){
    console.log("negative")
}else if (xx>0){
    console.log("positive")
}else {
    console.log("zero")
}

for(let i=1;i<=10;i++){
    console.log(i)
}

for(let j=2;j<=20;j+=2)
    console.log(j);



    //randm
    let random= Math.random() *6;
    console.log(random);
    let radnum= Math.floor(Math.random()*6+1);
    console.log(radnum);

    //array method
    let fruits = ["apple", "banana"];
    fruits.push("orange")
    console.log(fruits);

    let veg= ["apple","guova","cherry"];
    veg.pop();
    console.log(veg);

    let fruts=["banana","tomtom"];
    fruts.shift();
    console.log(fruts);

    let frts=["watermelon","fanta","peanut"];
    frts.unshift("apple");
    console.log(frts);

    let arr1=[1,2,3];
    let arr2=[4,5,6];
    let results=arr1.concat(arr2);
    console.log(results);

    let frits=["apple","banana","ice"];
    console.log(frits.indexOf("banana"));

    let fru=["wate","pa","kite"];
    console.log(fru.includes("wate"));

    
    //public holdday
    for (let i = 1; i <= 10; i++) {
        console.log(i);
      }

      
let i = 1;
let sum = 0;

while (i <= 100) {
  sum += i;
  i++;
}
console.log("Sum =", sum);


let frt = ["Apple", "Banana", "Mango"];

for (let fruit of frt) {
  console.log(fruit);
}

//switch
let day = 3;
switch(day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  case 6: console.log("Saturday"); break;
  case 7: console.log("Sunday"); break;
  default: console.log("Invalid day");
}

let age = 20;
switch(true) {
  case (age < 13): console.log("Child"); break;
  case (age < 20): console.log("Teenager"); break;
  case (age < 60): console.log("Adult"); break;
  default: console.log("Senior");
}


//function
function greet(name) {
    return `Hello, ${name}!`;
  }
  console.log(greet("Divine"));
  

  function rectangleArea(length, width) {
    return length * width;
  }
  console.log(rectangleArea(5, 10));
  


    