// node: global
// web : window self


// setTimeout(()=>{
//     console.log('es2018')
// }, 1000)

// // 等价于上面
// window.setTimeout(()=>{
//     console.log('es2019')
// }, 1000)

// // 等价于上面
// self.setTimeout(()=>{
//     console.log('es2020')
// }, 1000)

const getGlobal = () => {
    if (typeof self !== 'undefined') {
        return self
    }
    if (typeof window !== 'undefined') {
        return window
    }
    if (typeof global !== 'undefined') {
        return global
    }
    throw new Error('无法找到全局对象')
}
const global = getGlobal()
console.log(global)

console.log(globalThis)