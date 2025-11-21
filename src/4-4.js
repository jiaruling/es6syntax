const str = 'imooc'

// console.log(str.padStart(8)) //    imooc
// console.log(str.padEnd(8)) // imooc   

// console.log(str.padStart(8, 'x')) // xxximooc
// console.log(str.padEnd(8, 'y')) // imoocyyy

// const now = new Date()
// const year = now.getFullYear()
// const month = (now.getMonth() + 1).toString().padStart(2, '0') // 0~11
// const day = (now.getDate()).toString().padStart(2, '0')
// console.log(`${year}-${month}-${day}`)

const tel = '13012345678'
const newTel = tel.slice(-4).padStart(tel.length, '*')
console.log(newTel)

console.log(new Date().getTime()) // 13位 ms
timestamp.padEnd(13, '0') // 伪代码，后端给的时间戳 10位