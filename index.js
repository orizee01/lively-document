// const newLine = () => {
//   let newL = '\n';
//   console.log(newL);
// }
// function exercice1() {
//   const greeting = "Hello my name is";
//   let myname = 'Michael';
//   let last_name = 'Mesfin';
//   const str = "And I have";
//   let apples = 7;
//   apples *= 3;
//   const end = "apples."
//   console.log(greeting, myname, last_name, str, apples, end);
//   newLine();
// }

// function exercice2() {
//   //Basic Arithemtic
//   let a = 4 + 7;
//   let b = 5 * 9;
//   let c = b / a;
//   console.log(c);
//   newLine();
// }

// function exercice3() {
//   //If-Else-first part
//   let x = 32;
//   //===

//   if (x == 9) {
//     console.log("True");
//   }

//   else {
//     console.log("False");
//   }

//   //second-part
//   let y = "Green";
//   if (y == 'Blue') {
//     console.log("Blue Detected");

//   }
//   else if (y == "Green") {
//     console.log("Green Detected");
//   }
//   else {
//     console.log("No green or blue detected");
//   }
// }

// function exercice5() {
//   let arr = [];
//   for (let i = 7; i <= 12; i++) {
//     console.log(arr.push(i), arr);
//   }

// }

// function exercice6() {

//   for (let set = 102; set >= 27; set -= 3)
//     console.log(set);

// }

// function exercice7() {

//   let n = [];
//   for (let j = 3; j <= 12; j++) {
//     n.push(j);
//   }
//   console.log(n);
// }
// //
// function exercice8() {
//   //
//   let n = [];
//   for (let i = 1; i <= 15; i++)
//     n.push(i);

//   // if((n[j]<3 || n[j]>7))
//   for (let j = 0; j < n.length; j++) {
//     if ((n[j] >= 3 && n[j] <= 7))
//       console.log(n[j]);
//   }

// }


// function exercice9() {
//   let truncate = "Microverse";
//   console.log(truncate.substring(0, 5), truncate.substring(5));
// }

// function ex10() {
//   let n = [];
//   for (let j = 1; j <= 10; j++) {
//     n.push(j);
//   }
//   n.push(13);
//   console.log(n.includes(13) ? 'Found it!' : 'Not found.');
// }

// function ex11() {
//   let n = [];
//   for (let j = 1; j <= 10; j++) {
//     n.push(j);
//   }

//   let m = [];

//   for (let k = 0; k < n.length; k++)
//     if (n[k] >= 4 && n[k] <= 9)
//       m.push(n[k]);

//   console.log(m);
// }
// function ex12() {

//   let bigarr = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

//   for (let i = bigarr.length - 1; i >= 0; i--)
//     for (let j = bigarr[i].length - 1; j >= 0; j--)
//       console.log(bigarr[i][j]);


// }

// function ex13() {
//   let nestedArr = [];
//   let subArr;
//   let revCount = 9;

//   for (let i = 0; i < 3; i++) {
//     subArr = [];
//     for (let j = 0; j < 3; j++) {
//       subArr.push(revCount);
//       revCount--;
//     }
//     nestedArr.push(subArr);
//   }

//   console.log(nestedArr)
// }
// function ex14() {

//   function mult(a, b) {
//     let c = a * b;
//     console.log(c);
//   }
//   function hello(name) {
//     return 'Hello ' + name + '!'

//   }

//   console.log(hello('Bridgetorn'))
//   mult(5, 8);

// }
// /**/
// function ex15(arr) {
//   let output = [];

//   for (let i = 0; i < arr.length; i++)
//     output.push(arr[i] * 2);

//   return output;

// }
// let result = ex15([1, 2, 3, 4, 5]);


// let s = "Hello ?";
// //console.log(s[0],s.substring(1));
// function ex16() {

//   let arr = [1, 2, 1, 2];

//   function revTranslate(arr) {
//     let revArr = [];


//     arr.forEach((num, index) => {

//       num === 1 ? arr.splice(index, 1, 'one')
//         : num === 2 ? arr.splice(index, 1, 'two')
//           : num === 3 ? arr.splice(index, 1, 'three')
//             : num === 4 ? arr.splice(index, 1, 'four') : num
//     })
//     // for(let i =arr.length- 1; i>=0; i--){
//     //   if(arr[i]==1)
//     //     revArr.push('one');
//     //   if(arr[i]==2)
//     //     revArr.push('two');
//     //   if(arr[i]==3)
//     //     revArr.push('three');
//     //   if(arr[i]==4)
//     //     revArr.push('four');
//     // }
//     return arr.reverse();
//   }

//   console.log(revTranslate(arr));

// }
// // ex16()
// // console.log(Math.ceil(6/5)*5);
// // console.log(21/5);
// function isPrime(num) {
//   for (let i = 2; num > i; i++) {
//     if (num % i == 0) {
//       return false;
//     }
//   }
//   return num > 1;
// }


// function vowelsAndConsonants(s) {
//   const vowels = ['a', 'e', 'i', 'o', 'u'];
//   const stringarray = s.split('');
//   let cons = '';
//   for (let i = 0; i < s.length; i++) {
//     for (let j = 0; j < vowels.length; j++) {
//       if (s[i] == vowels[j]) {
//         console.log(s[i]);
//       }

//     }

//   }
//   // s.join('');
//   let flag = 'down';
//   for (let i = 0; i < s.length; i++) {
//     flag = 'down';
//     for (let j = 0; j < vowels.length; j++) {
//       if (s[i] == vowels[j])
//         flag = 'raise';
//     }

//     if (flag === 'raise')
//       console.log(s[i]);
//   }

// }
// function timeConversion(s) {
//   // Write your code here
//   let militaryTime = '';
//   let time = s.split(':');
//   let time12 = parseInt(time[0]);
//   let annotation = s.slice(-2);
//   let seconds = s.slice(-4).substr(0, 2);
//   time[2] = seconds;

//   if (annotation == 'AM' && time12 == 12) {
//     time12 = 0;
//     time.splice(0, 1, time12);

//   }

//   // else if (annotation=='AM' && time12<12)
//   //     time.splice(0,1,time12)

//   else if (annotation == 'PM' && time12 < 12) {
//     time12 += 12;
//     time.splice(0, 1, time12);
//   }
//   // else if ((annotation=='PM' && time12==12))
//   //     time.splice(0,1,time12)


//   militaryTime = time.join(':');
//   console.log(time, militaryTime)
//   // console.log(annotation,time12,time,militaryTime)
//   return militaryTime
// }

// function getRandomIntInclusive(min, max) {
//   min = Math.ceil(min);
//   max = Math.floor(max);
//   return Math.floor(Math.random() * (max - min + 1) + min); //The maximum is inclusive and the minimum is inclusive
// }
// 9
// 10 5 20 20 4 (5) 2 25 1
//    if score is less than min previous score
//   and if score is greater than max previous score

//         min max
// [10,10]   0, 0
// [5,10]    1, 0
// [5,20]    1, 1
// [5,20]    1, 1
// [4, 20]   2, 1
// [4, 20]   2, 1
// [2, 20]   3, 1
// [2, 25]   3, 2
// [1, 25]   4, 2

/*
(function(a){
  let map = new Map();

  a.forEach(e => {
    if(map.has(e)) {
      let count = map.get(e);
      console.log(count)
      map.set(e, count + 1);
    } else {
      map.set(e, 1);
    }
  });

  let hasDup = false;
  let dups = [];
  map.forEach((value, key) => {
    if(value > 1) {
      hasDup = true;
      dups.push(key);
    }
  });
   console.log(dups);
   return hasDup;
  })([2,4,6,2,1,4]);
*/
// function chunkArrayInGroups(arr, size) {
//   // console.log(arr);
//   newArr = [];
//   for (let i = 0; i < arr.length; i += size) {
//     newArr.push(arr.slice(i, i + size));
//   }
//   console.log(newArr);
// }
//chunkArrayInGroups([1,2,3,4,5],4)


// let n =6;

// for ( let i=0; i<n; i++){
//         let string ="";
//         for(let j=0; j<n-i-1; j++){
//             string+=" ";
//         }
//         for(let k=0; k<i+1; k++){
//             string+="#";
//         }
//         console.log(string);
// }
// for(let i=0 ; i < n ; i++){ 
//   let stairs = ""; 
//   for(let j = 0; j < n-i-1 ; j++){ 
//     stairs+= " "; 
//   } 
//   for(let k=0; k <=i ; k++){ 
//     stairs+= "#"; 
//   } 
//   console.log(stairs); 
// }
// let arr = [1, 2, 3, 4];

// let x = arr.map(num => num > 2 ? num += 2 : num *= 2
// );

// console.log(x, arr)

// function largestOfFour(arr) {
//   let finArray = []
// for(let i = 0; i < arr.length; i++){
//   let newArray = (Math.max(...arr[i]))
//   finArray.push(newArray)
//   // console.log((finArray))
// }
  
//   return finArray;
// }
  // how to loop through an array of object and filter the invalid id
  let arr = [ {id: 1}, {id: 2},{} , {id: 3}, {id: 4}];
  let newArr = arr.filter(el => el.id);
   console.log(newArr)


