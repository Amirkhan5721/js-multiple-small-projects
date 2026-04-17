// AJAX stand for Asychronous Javascript and XML

// Ajax is a technique for creating fast  and dynamic web pages

// Example no 01

// function loadData() {
//   var xhttp = new XMLHttpRequest();
//   xhttp.onreadystatechange = function () {
//     if (this.readyState == 4 && this.status == 200) {
//     //   console.log(this.responseText)
//       document.getElementById("demo").innerHTML = this.responseText;
//     } else if (this.readyState == 4 && this.status == 404) {
//       // console.log(`File not found.`)
//       document.getElementById("demo").innerHTML = this.responseText;
//     }
//   };

//   // true for Asynchronous
//   xhttp.open("GET", "content/readme.txt", true);
// //   xhttp.open('GET', "https://jsonplaceholder.typicode.com/posts", true);

//   // false for Synchronous
//   // xhttp.open('GET', "content/readme.txt", false);
//   xhttp.send();
// }

// Example no 02

// const demo = document.querySelector("#demo");

// demo.addEventListener("click", loadData);

// function loadData() {
//   var getHttp = new XMLHttpRequest();
//   // write a function
//   getHttp.onreadystatechange = function () {
//     if (this.readyState == 4 && this.status == 200) {
//       document.getElementById("para").innerHTML = this.responseText;
//       console.log(this.responseText);
//     } else if (this.readyState == 4 && this.status == 404) {
//       document.getElementById("para").innerHTML = this.responseText;
//       //   console.log(this.responseText)
//     }
//   };

//   getHttp.open("GET", "./content/readme.txt", true);
//   getHttp.send();
// }



const setData = document.querySelector("#demoBtn");
setData.addEventListener("click", () => {
  var dataSetHttp = new XMLHttpRequest();
  // create function
  dataSetHttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
      document.querySelector("#setDataPara").innerHTML = this.responseText;
    } else if (this.readyState == 4 && this.status == 404) {
      document.querySelector("#setDataPara").innerHTML = this.responseText;
    }
  };

  dataSetHttp.open("GET", "content/readme.txt", true);
  dataSetHttp.send();
});
