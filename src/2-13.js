// // 类的定义
// class People {
//     constructor(name, age) {
//         this.name = name
//         this.age = age
//     }
    
//     showName() {
//         console.log(this.name)
//     }
//     // 静态方法
//     static getCount() {
//         return 5
//     }
// }

// // ES6静态属性
// People.count = 9


// // 类的继承
// class Coder extends People {
//     constructor(name, age, company) {
//         super(name, age)
//         this.company = company
//     }
//     showCompany() {
//         console.log(this.company)
//     }
// }


// const bar = new Bar(); // it's ok
// function Bar() {
//   this.bar = 42;
// }

// const foo = new Foo(); // ReferenceError: Foo is not defined
// class Foo {
//   constructor() {
//     this.foo = 42;
//   }
// }

// 引用一个未声明的变量
// function Bar() {
//   baz = 42; // it's ok
// }
// const bar = new Bar();

// class Foo {
//   constructor() {
//     fol = 42; // ReferenceError: fol is not defined
//   }
// }
// const foo = new Foo();

// 引用一个未声明的变量
// function Bar() {
//   this.bar = 42;
// }
// Bar.answer = function() {
//   return 42;
// };
// Bar.prototype.print = function() {
//   console.log(this.bar);
// };
// const barKeys = Object.keys(Bar); // ['answer']
// const barProtoKeys = Object.keys(Bar.prototype); // ['print']

// class Foo {
//   constructor() {
//     this.foo = 42;
//   }
//   static answer() {
//     return 42;
//   }
//   print() {
//     console.log(this.foo);
//   }
// }
// const fooKeys = Object.keys(Foo); // []
// const fooProtoKeys = Object.keys(Foo.prototype); // []

function Bar() {
  this.bar = 42;
}
Bar.prototype.print = function() {
  console.log(this.bar);
};

const bar = new Bar();
const barPrint = new bar.print(); // it's ok

class Foo {
  constructor() {
    this.foo = 42;
  }
  print() {
    console.log(this.foo);
  }
}
const foo = new Foo();
const fooPrint = new foo.print(); // TypeError: foo.print is not a constructor