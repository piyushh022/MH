// // console.log("Hello Javascript");
// // console.log("Welcome TO CSE");
// //var studentName="Piyush";
// //let marks=80;
// //const college="LPU";

// //console.log(studentName);
// //console.log(marks);
// //console.log(college);
// //marks=90;
// //console.log("Updated marks:", marks);

// //let college="LPU";
// //function showCollege(){
//   //  console.log(college);
// //}
// //showCollege();
// //console.log(college);
// //function studentDetails(){
//     //let studentName="Piyush";
//    // console.log(studentName);

// //}
// //studentDetails();
// //console.log(studentName);
// //let studentName="IronMan";
// //let marks=80;
// //let percentage=77;
// //let isPassed=true;
// //let result;
// //let selectedStudent=null;
// //console.log(typeof studentName);
// //console.log(typeof marks);
// //console.log(typeof percentage);
// //console.log(typeof isPassed);
// //console.log(typeof result);
// //console.log(typeof selectedStudent);

// //let value=1000;
// //console.log(value);
// //console.log(typeof value);
// //value="Piyush";
// //console.log(value);
// //console.log(typeof value);

// //let a=5;
// //let b=10;
// //console.log(a+b);
// //console.log(a-b);
// //console.log(a*b);
// //console.log(a/b);
// //console.log(a%b);
// //console.log(a ** b);

// //comparison
// //console.log(a>b);
// //console.log(a<b);
// //console.log(a === b);

// //logical
// //let isStudent=true;
// //let hasID=false;
// //console.log(isStudent && hasID);
// //console.log(isStudent || hasID);
// //console.log(!isStudent);

// //Assignment
// //let score=50;
// //score += 10; 
// //console.log(score);
// //let marks=85;
// //if(marks>=90){
// //  console.log("Grade A");
// //}
// let day=2;
// switch (day){
//  case 1:
//    console.log("Monday");
//    break;
//  case 2:
//    console.log("Tuesday");
//    break;
//   case 3:
//    console.log("Wednesday");
//    break;
//  default:
//    console.log("Invalid Day"); 
// }

// for (let i=1;i<=5;i++){
//  if(i===3){
//    continue;
//  }
//  console.log(i);
// }

// function greet(){
//  console.log("Welcome to javascript");
// }
// greet();
// greet();
// function greetStudent(name){
//  console.log("Welcome" + name);
// }
// greetStudent("Piyush");
// greetStudent("Me");

// function add(a,b){
//  return a+b;
// }
// let result=add(10,30);
// console.log(result);

// const multiply=function(a,b){
//  return a*b;
// }
// console.log(multiply(5,4));

// const subtract=(a,b)=>{
//  return a-b;
// }
// console.log(subtract(10,4));

// let students=["Piyush", "Rahul", "Me"];
// console.log(students);
// console.log(students.length);
// students.push("vikas");
// console.log(students);
// students.unshift("Rahul");
// console.log(students);
// students.pop();
// console.log(students);
// console.log(students);
// console.log(students.indexOf("Me"));

// let numbers=[10,20,30,40,50,60,70];
// let selected=numbers.slice(1,4);
// console.log(selected);
// console.log(numbers);

// //splice
// let fruits=["Mango","Banana","Orange","Apple"];
// fruits.splice(1,2,"Kiwi","Grapes");
// console.log(fruits);

// let first=["Raj","Ram"]
// let second=["Rahul","Piyush"];
// let all=first.concat(second);
// console.log(all);

// let marks=[80,90,40,30];
// for(let i=0;i<marks.length;i++){
//  console.log(marks[i]);
// }
// let marks=[80,90,40,30];
// marks.forEach(function(mark){
//   console.log(mark);
// })
//   let name="Piyush Das";
//   console.log(name.toUpperCase());
 
//  // while loop
//   let i=1;

//   while (i<=5){
//     console.log(i);
//     i++;
//   }

//   //do while
//   let number=10;

//   do {
//     console.log(number);
//     number++;
//   }

// // For of 
//   const subjects=["HTML","CSS","JS"]
//   for (const subject of subjects) {
//     console.log(subject);
//   }

//  // for in
//   const student= {
//     name: "Rahul",
//     age:20,
//     course:"CSE"
//   }

//   for (const key in subjects) {
//     console.log(key,student[key]);
//   }

// //  map
//   const marks=[30,40,50,60];

//   const updatedMarks = marks.map( mark => mark + 5);

//   console.log(updatedMarks);

//  // filter
//   const marks=[25,45,60,35,80];
//   const passed=marks.filter(mark=> mark >=40);
//   console.log(passed);

//   //reduce
//   const marks=[50,60,70];
//   const total=marks.reduce((sum,mark) => sum + mark);
//   console.log(total);

// function displayMessage(message) {
//   console.log(message);
// }
// function calculate(a,b,callback){
//   const result=a+b;
//   callback(result);
// }
// calculate(10,20,displayMessage);
//  const pattern=/^\d{10}$/;
//     console.log(pattern.test("9876543210"));
//     //true
//     console.log(pattern.test("98765"));
//     //false
//     document.getElementById("loadUsers").addEventListener("click", async () => {

//     const usersList = document.getElementById("users");

//     usersList.textContent = "Loading...";

//     try {

//         const response = await fetch(
//             "https://jsonplaceholder.typicode.com/users"
//         );

//         if (!response.ok) {
//             throw new Error("Request failed");
//         }

//         const users = await response.json();

//         usersList.textContent = "";

//         users.forEach(user => {
//             const li = document.createElement("li");
//             li.textContent = user.name + " - " + user.email;
//             usersList.appendChild(li);
//         });

//     } catch (error) {

//         usersList.textContent = "Error loading users.";
//         console.log(error);
//     }
// });
document.getElementById("locationBtn").addEventListener("click", () => {

    const result = document.getElementById("locationResult");

    if (!navigator.geolocation) {
        result.textContent = "Geolocation is not supported.";
        return;
    }

    result.textContent = "Requesting location...";

    navigator.geolocation.getCurrentPosition(
        function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            result.textContent =
                `Latitude: ${latitude}, Longitude: ${longitude}`;
        },

        function(error) {
            result.textContent = "Location permission denied or unavailable.";
        }
    );
});