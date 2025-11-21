// let target = {
//     a: {
//         b: {
//             c: 2,
//             h: 3
//         },
//         e: 4,
//         f: 5,
//         g: 6
//     },
//     x: 7,
//     y: 8
// }
// let source = {
//     a: {
//         b: {
//             c: 1
//         },
//         e: 2,
//         f: 3
//     },
//     x: 10,
//     z: 9
// }
// Object.assign(target, source)
// console.log(target)

// let a = 5
// let b = a
// a = 6
// console.log(a, b)

// let a = 5
// let b = a
// a = 6
// console.log(a, b)

// let obj1 = {
//     name: 'xiecheng',
//     age: 34
// }
// let obj2 = obj1 // 只是拷贝了栈内存中的引用地址
// obj1.age = 18
// console.log(obj1) // {name: 'xiecheng', age: 18}
// console.log(obj2) // {name: 'xiecheng', age: 18}


// let obj1 = {
//     name: 'xiecheng',
//     age: 34,
//     x: {
//         cc: 10
//     }
// }
// let str = JSON.stringify(obj1)
// let obj2 = JSON.parse(str)
// obj1.age = 18
// obj1.x.cc = 100
// console.log(obj2)
// console.log(obj1)

let checkType = data => {
    return Object.prototype.toString.call(data).slice(8, -1)
}
// checkType({})

let deepClone = target => {
    let targetType = checkType(target)
    let result
    if (targetType === 'Object') {
        result = {}
    } else if (targetType === 'Array') {
        result = []
    } else {
        return target
    }
    for (let i in target) {
        let value = target[i]
        let valueType = checkType(value)
        if (valueType === 'Object' || valueType === 'Array') {
            result[i] = deepClone(value) // 递归
        } else {
            result[i] = value
        }
    }
    return result
}
let arr1 = [1, 2, {age: 18}]
let arr2 = deepClone(arr1)
arr2[2].age = 34
console.log(arr1)

let obj1 = {
    name: 'xiecheng',
    hobby: ['coding', 'eating']
}
let obj2 = deepClone(obj1)
obj2.hobby[0] = 'sleeping'
console.log(obj1)
console.log(obj2)