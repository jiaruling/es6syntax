// dot  www.imooc.com  dotAll
// . 
// const reg = /./
// console.log(reg.test('5')) // true
// console.log(reg.test('x')) // true
// console.log(reg.test('\n')) // false
// console.log(reg.test('\r')) // false
// console.log(reg.test('\u{2028}')) // false
// console.log(reg.test('\u{2029}')) // false

// const reg = /./s
// console.log(reg.test('5')) // true
// console.log(reg.test('x')) // true
// console.log(reg.test('\n')) // true
// console.log(reg.test('\r')) // true
// console.log(reg.test('\u{2028}')) // true
// console.log(reg.test('\u{2029}')) // true

// const date = /(\d{4})-(\d{2})-(\d{2})/.exec('2020-01-01')
// console.log(date) // ['2020-01-01', '2020', '01', '01', index: 0, input: '2020-01-01', groups: undefined]
// console.log(date[1]) // 取年
// console.log(date[2]) // 取月
// console.log(date[3]) // 取日

// const reg = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/
// console.log(reg.exec('2020-02-01'))
// const groups = reg.exec('2020-02-01').groups // 取groups中的值
// // const year = groups.year
// // const month = groups.month
// // const day = groups.day
// const {year, month, day} = groups // 解构赋值
// console.log(year, month, day)

// const str = 'ecmaxxscript'
// console.log(str.match(/ecma(?=script)/))

const str = 'ecmascript'
// 后面部分是确定的，前面必须是ecma，才算匹配成功
console.log(str.match(/(?<=ecma)script/))
// 后面部分是确定的，前面必须不是ecma，才算匹配成功
console.log(str.match(/(?<!ecma)script/))