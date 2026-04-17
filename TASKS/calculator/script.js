// class hello {

// // Types of methods constructor, prototype, static
// Constructor
// constructor() {
//     console.log("Constructor method directly called ")
// }

// // Prototype method
// message(){
//     console.log("Hello class world!, ")
// }
// sorry() {
//     console.log("sorry class world")
// }

// // Static method
//  static staticMethod() {
//     console.log("static method directly called write class name and . function name")
//  }
// }
// hello.staticMethod(); 
// let a = new hello();
// a.message();
// a.sorry();

// class student {
//     constructor() {
//         let name;
//         console.log("Constructor Function!")
//     }

//     hello() {
//         console.log("Hello " + this.name)
//     }

// }

// let studentClass = new student();
// studentClass.name = "Amir Khan";
// studentClass.hello();

// class student {
//   constructor(name, age) {
//     this.studentName = name;
//     this.studentAge = age;
//     console.log("Constructor Function");
//   }
//   hello() {
//     console.log(`Hello i am ${this.studentName}
// and i am ${this.studentAge} year old. `);
//   }
// }

// let std = new student("Amir Khan", 25);
// let stdu = new student("Imran Khan", 5);

// std.hello();
// stdu.hello();

// Inheritance 

class employee {
    constructor(name,age,salary) {
        this.employeeName = name;
        this.employeeAge = age;
        this.employeeSalary = salary;
        // cvonsole.log(`Employee is base Class and manager is derived Class.`);
    }

    info() {
        document.write(`<h2>Employee Class</h2>
                      Name : ${this.employeeName} <br>
                      Age : ${this.employeeAge} <br>
                      Salary : ${this.employeeSalary} <br>`);
    }
}

class manager extends employee {

    info() {
        // super.info();
        // console.log(`Manager name is ${this.employeeName}`);
        let advanceMoney = 1000;
        let awardMoney = 1500;
        let totalSalary = this.employeeSalary + advanceMoney + awardMoney;

        document.write(`<h2>Manager Class</h2>
                      Name : ${this.employeeName} <br>
                      Age : ${this.employeeAge} <br>
                      Salary : ${totalSalary} <br>`);
    }

    // constructor(name) {
    //     super();
    //     console.log(`manager class ${name}`)
    // }
}
let a = new manager("Amir Khan", 25, 40000);
let b = new employee("Ahmad Afridi", 23, 20000)
a.info();
b.info();