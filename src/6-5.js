// ES10 之前的写法
// const validJSON = json => {
//     try {
//         JSON.parse(json)
//         return true
//     } catch (e) {
//         return false
//     }
// }

// ES10的写法
const validJSON = json => {
    try {
        JSON.parse(json)
        return true
    } catch  {
        return false
    }
}


const json = '{"name":"imooc", "course": "es"}'
console.log(validJSON(json))