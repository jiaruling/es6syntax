// const foo = (a, b, c, d) => {
//     console.log(a)
//     console.log(b)
//     console.log(c)
//     console.log(d)
// }
// // 普通用法
// foo(1, 2, 3, 4) // 1 2 3 4

// //带标签的模板字符串的用法 ES6
// const name = 'xiecheng'
// const age = 34
// foo`这是${name}, 他的年龄是${age}岁` // '这是', ', 他的年龄是', '岁', raw: Array(3)]

const foo = arg => {
    console.log(arg)
}
foo`\u{61} and \u{62}` // ['a and b', raw: Array(1)]
foo`\u{61} and \unicode` // [undefined, raw: Array(1)]

// let str = `\u{61} and \unicode` // 直接报错