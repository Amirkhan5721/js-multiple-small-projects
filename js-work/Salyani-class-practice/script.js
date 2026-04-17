//problem 01

// function trafficLights(changeTrafficLight) {
//   switch (changeTrafficLight) {
//     case "red":
//       return "Stop";
//     case "yellow":
//       return "Prepare to stop";
//     case "green":
//       return "Go";
//     default :
//       return "Unknown Color"
//   }
// }
// console.log(trafficLights("red"));
// console.log(trafficLights("yellow"));
// console.log(trafficLights("green"));
// console.log(trafficLights("blue"));

// trafficLights();

// problem 02
// function fruitsPrice(fruitName) {
//   switch (fruitName) {
//     case "orange":
//       return "200 Rs ";
//     case "apple":
//       return "300 Rs";
//     case "banana":
//       return "150 Rs";
//     case "grape":
//       return "400 Rs";
//     default:
//       return "Price not avilable";
//     }
// }
// console.log(fruitsPrice("orange"));
// console.log(fruitsPrice("apple"));
// console.log(fruitsPrice("banana"));
// console.log(fruitsPrice("grape"));
// console.log(fruitsPrice("mango"));

// fruitsPrice();

//Problem 03

function vehicleTypeCode(vehicleName) {
  switch (vehicleName) {
    case "C":
      return  "C for Car";
    case "M":
      return  "M for MotorCycle";
    case "T":
      return  "T for Truck";
    default:
      return  "Unkhown vehicle type";
  }
}
console.log(vehicleTypeCode("C"));
console.log(vehicleTypeCode("M"));
console.log(vehicleTypeCode("T"));
console.log(vehicleTypeCode("F"));

vehicleTypeCode();
