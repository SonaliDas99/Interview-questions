//typeof example:
// let name="rahul";
// let age= 22;
// let isStudent= true;
// let salary;
// let result=null;
// let skills=["html","css", "javascript"];
// let student = {
//     name: "rahul",
//     age:22
// };
// console.log(typeof name);
// console.log(typeof age);
// console.log(typeof student);

//coding sample for map filter reduce function

//const numbers = [1,2,3,4,5];
//to doubled every number
//const doubled= numbers.map(n=> n*2);
//to get even numbers
//const even = numbers.filter(n=>n*2===0);
//calculate total
//const total = numbers.reduce(
//     (sum,n)=> sum+n, 0
// ) ;
// console.log(doubled);
// console.log(even);
// console.log(total);


// const student={
//     name: "Rahhul",
//     age: 24,
//     city:"delhi"
// };

// let {name, ...oters}=student;
// console.log(name);
// console.log(oters);

// const heading = document.getElementById("mainHeading");
// heading.innerText= "welcome to Dynnova";
// console.log(heading.innerText);

// const element= document.getElementById("demo");
// console.log(element.innerHTML);

// var username = "sonali";
// let age = 27;
// const company = "dynnova";
 
// age = 26;
// var username = "rupali";
// //company = capgemini;
// console.log(company,age, username);

// const str= "dynnova";

// function reverseString(str){
//     return str.split("").reverse().join("");

// }
// console.log(reverseString("dynnova"));

// let number;
// function checkEvenOdd(){
//     if (number%2===0){
//         return "even";
//     }else{
//         return "odd";
//     }
// }
// console.log(checkEvenOdd(15));

// let numbers;
// function findLargest(numbers){
//     return Math.max(...numbers);
// }
// console.log(findLargest([22,30,90]));

// const str="javascript";

// function countVowels(str){
//     const vowels= "aeiou";
//     count=0;
    
//     for (let char of str.toLowerCase()){
//         if(vowels.includes(char)){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countVowels("jAvAscript"));

//example of array annd object

// const fruit=["apple","banana", "strawberry"];
 
// const employee=[
//     {
//         id:"EMP101",
//         name: "Gaurav",
//         role: "SAP Consultant",
//         age: 25,
//         experience: 1
//     },
//     {
//         id:"EMP102",
//         name: "Rupali",
//         role: "developer",
//         age: 25,
//         experience: 1
//     },
//     {
//         id:"EMP103",
//         name: "Sonali",
//         role: "Developer",
//         age: 25,
//         experience: 1
//     }

// ];

// // console.log(fruit[3]);
// // console.log(employee.role,employee.experience);
// console.log(employee[1]);

// const number=[1,2,3,4];
// const result= number.forEach(n=> n*2);

// const result2= number.map(n=> n*2);
// console.log(result);
// console.log(result2);

// const arr1=[1,2,3,4];
// const arr2= [...arr1,5,6];
// console.log(arr2);

// function add(...numbers){
//     .

// }
// console.log("first");
// setTimeOut(()=>{
//     console.log("second");
// },2000);
// console.log("third");

// const myPromise= new Promise((resolve,reject)=>{
//     let success= true;
//     if(success){
//         resolve("data received");
//     }else{
//         reject("something went wrong");
//     }
// });
// myPromise.then(result=>console.log(result))
// .catch(error => console.log(error)
// );

// let str = "dynnova";
// function reverseStr(str){
//     return str.split("").reverse().join("")
// }
// console.log(reverseStr("dynnova"));

let number=50;
function checkEvenOdd(number){
    if(number%2 !==0){
        console.log("odd");
    }else{
        console.log("even");
    }
}
console.log(checkEvenOdd(number));