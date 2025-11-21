// function foo() {
//     return 'imooc'
// }
// console.log(foo())

// async function foo(){
//     return 'imooc' // Promise.resolve('imooc')
// }
// console.log(foo())

// async function foo() {
//     let result = await 'imooc'
//     console.log(result)
// }
// foo()

// function delay(ms) {
//     return new Promise(resolve =>
//         setTimeout(resolve, ms)
//     )
// }

// async function run() {
//     console.log("A")
//     await delay(1000)
//     console.log("B")
// }

// run()
// console.log("C")
// console.log("D")

// await Promise.reject('err')

// function timeout() {
//     return new Promise(resolve => {
//         setTimeout(()=>{
//             // console.log(1)
//             resolve(1)
//         }, 1000)
//     })
// }

// async function foo(){
//     const res = await timeout()
//     console.log(res)
//     console.log(2)
// }
// foo()

function timeout() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // resolve('success')
            reject('fail')
        }, 1000)
    })
}
async function foo() {
    return await timeout()
}
foo().then(res => {
    console.log(res);
}).catch(err => {
    console.log(err)
})
