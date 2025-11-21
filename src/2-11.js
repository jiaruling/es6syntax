// // 类
// // 类的构造函数
// function People(name, age) {
//     console.log(this)
//     // 实例属性
//     this.name = name
//     this.age = age
//     // 没实例化一个对象+1
//     People.count++
// }

// // 静态属性
// People.count = 0
// // 静态方法
// People.getCount = function() {
//     console.log(this) // 指向当前构造函数
//     console.log('当前共有' + People.count + '个人')
// }

// // 实例方法
// People.prototype.showName = function () {
//     console.log('我的名字是' + this.name)
// }

// // 实例化对象
// let p1 = new People('xiecheng', 34)
// console.log(p1)
// p1.showName()

// let p2 = new People('zhangsan', 20)
// console.log(p2)
// p2.showName()

// // 调用静态属性和方法
// console.log(People.count)
// People.getCount()

// 实例属性
let str = new String('imooc')
console.log(str)

let arr = new Array(1, 2, 3)
console.log(arr)

let obj = new Object()
obj.name = 'xiecheng'
console.log(obj)

// 静态方法
console.log(Math.max(4, 5))
console.log(Math.random())