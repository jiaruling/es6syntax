// const arr1 = [1, 2, 3]
// const arr2 = [4, 5, 6]
// const arr3 = [...arr1, ...arr2]
// console.log(arr3)


// const obj1 = {
//     name: 'xiecheng',
//     age: 34,
//     course: ['es', 'js', 'ts']

// }

// // 克隆对象, 对于基本数据类型是深拷贝，对于引用数据类型是浅拷贝
// const obj2 = {
//     ...obj1
// }
// obj1.age = 18
// obj1.course.push('python')
// console.log(obj2)


// const obj1 = {
//     name: 'xiecheng',
//     age: 34
// }
// const obj2 = {
//     school: 'imooc',
//     age: 18
// }

// const obj4 = {...obj1, ...obj2}
// console.log(obj4) // {name: 'xiecheng', age: 18, school: 'imooc'}

const obj1 = {
    name: 'xiecheng',
    age: 34,
    school: 'imooc',
    course: 'es'
}

const {name, age, ...rest} = obj1
console.log(name) // xiecheng
console.log(age) // 34
console.log(rest) // {school: 'imooc', course: 'es'}