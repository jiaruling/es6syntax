// Symbol
const s = Symbol('imooc')
console.log(s) // Symbol(imooc)
s.description = 'es'
console.log(s)
console.log(s.description) // imooc, 只读属性

const s2 = Symbol()
console.log(s2.description) // undefined