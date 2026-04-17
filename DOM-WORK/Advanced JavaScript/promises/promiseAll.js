// Promise.all() method is used
// if all promises is true so then() function is called otherwise catch() function is called
// if one promise is rejected, all promises is rejected and call catch() function

// Example 01
// let p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log(`The first promise is resolved.`);
//         resolve(10);
//     }, 1 * 1000);
// });

// let p2 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log(`The second promise is rejected.`);
//         reject(`Failed`);
//     }, 2 * 1000);
// });

// let p3 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log(`The third promise is resolved.`);
//         resolve(30);
//     }, 3 * 1000);
// });

// var total = 0;

// Promise.all([p1,p2,p3]).then((result) => {
//     for (var i in result) {
//         total += result[i]
//     };
//     console.log(`Results : ${result}`);
//     console.log(`Total : ${total}`);
// }).catch((error) => {
//     console.log(`Error : ${error}`);
// });

// Example 02
//Easy way to run promises.all()

let promiseCall = function (returnData, message) {
  return function (resolve, reject) {
    setTimeout(() => {
      console.log(`The ${message} promise is resolved.`);
      resolve(returnData);
    }, returnData * 100);
  };
};

let p1 = new Promise(promiseCall(10, "first"));
let p2 = new Promise(promiseCall(20, "Second"));
let p3 = new Promise(promiseCall(30, "Third"));
let p4 = new Promise(function(resolve, reject){
    reject("The 4th promise is rejected.");
});


var total = 0;

Promise.all([p1, p2, p3,p4])
  .then((result) => {
    for (var i in result) {
      total += result[i];
    }
    console.log(`Results : ${result}`);
    console.log(`Total : ${total}`);
  })
  .catch((error) => {
    console.log(`Error : ${error}`);
  });
