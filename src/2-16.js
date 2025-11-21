// let m = new Map()
// let obj = {
//     name: 'imooc'
// }
// m.set(obj, 'es')
// console.log(m.get(obj))
// m.delete(obj)
// console.log(m)
// console.log(m.has(obj))

// let map = new Map([
//     ['name', 'imooc'],
//     ['age', 5]
// ])
// console.log(map.size)
// console.log(map.has('name'))
// console.log(map.get('age'))
// map.set('name', 'zhangsan')
// console.log(map)
// map.delete('name')
// console.log(map)

// map.forEach((value, key) => console.log(value, key))

// for(let [key, value] of map){
//     console.log(key, value)
// }

// for(let key of map.keys()){
//     console.log(key)
// }

// for(let value of map.values()){
//     console.log(value)
// }

// for(let [key, value] of map.entries()){
//     console.log(key, value)
// }

let wm = new WeakMap()
wm.set('name', 'zhangsan')
// wm.set([1], 2)
// wm.set({
//     name: 'imooc'
// }, 'es')
// console.log(wm)
// // wm.clear()
// console.log(wm.size())