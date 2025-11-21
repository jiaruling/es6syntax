// export const a = 5
// export const b = 'imooc'
// export const sum = (x, y) => x + y
// export const obj = {
//     name: 'es'
// }

// const a = 5
// const b = 'imooc'
// const sum = (x, y) => x + y
// const obj = {
//     name: 'es'
// }

// class People {
//     constructor(name) {
//         this.name = name
//     }
//     showName() {
//         console.log(this.name)
//     }
// }

// export {
//     a,
//     b,
//     sum,
//     obj,
//     People
// }

// const a = 5
// export default a
// // export default const a = 5 // 语法错误

// export const b = 'imooc' // 可以导出
// // export default b // 不能再次使用 export default


// 写法一
// export default function sum(x, y) {
//     return x + y
// }
// // 写法二
// // export default sum

// export const str = 'imooc'

const a = 5
const b = 'imooc'
const sum = (x, y) => x + y
const obj = {
    name: 'es'
}
class People {
    constructor(name) {
        this.name = name
    }
    showName() {
        console.log(this.name)
    }
}
export default {
    a,
    b,
    sum,
    obj,
    People
}