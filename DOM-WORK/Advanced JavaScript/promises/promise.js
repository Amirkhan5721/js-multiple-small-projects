// Promise method Topic

// function prom(complete) {
//   console.log(`Fetching data, please wait!`);
//   return new Promise(function (resolve, reject) {
//     setTimeout(() => {
//       if (complete) {
//         resolve("I am Successful");
//       } else {
//         reject("I am Failed");
//       }
//     }, 2000);
//   });
// }

// let onfulfilment = (result) => {
//   console.log(result);
// };
// let onRejection = (error) => {
//   console.log(error);
// };

// prom(false).then(onfulfilment).catch(onRejection);


// second way to write the above function

// prom(true).then((result) => {
//     console.log(result);
// }).catch((error) => {
//     console.log(error);
// });

// Second example

// function promCalc(num1, num2){
//     return new Promise(function(resolve, reject) {
//         console.log(`Fetching data, Please wait!`);
//         let calculate = num1 / num2;
//         setTimeout(() => {
//             if (num1, num2) {
//                 resolve(`Your Answer is : ${calculate}`);
//             } else {
//                 reject(`Failed to Calculate`);
//             }
//         }, 2000);
//     });
// }; 

// promCalc(40,7).then(result => {
//     console.log(result);
// }).catch(error => {
//     console.log(error);
// });

// Real Life example with Ajax to used jquery CDN

function promAjax () {
    return new Promise (function(solveValue,rejectValue) {
        console.log(`Fetching data through Ajax`);
        setTimeout(()=> {
            $.get("https://jsonplaceholder.typicode.com/posts",function(data){
                solveValue(`Load JSON data ${data}`);
            }).fail(err => {
                rejectValue(`Failed to load JSON.`)
            })
        },2000)
    });
}

promAjax().then((result)=> {
    console.log(result);
}).catch((wrongData) => {
    console.log(wrongData);
})