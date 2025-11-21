
// for
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i] == 2){
//         continue
//     }
//     console.log(arr[i])
// }

// // forEach
// arr.forEach(function(elem, index, array) {
//   console.log('当前元素:', elem);
//   console.log('索引:', index);
//   console.log('整个数组:', array);
// });

// /*
// * array参数的实际用途
// *   1.直接访问原数组
// *   2.打印下一个元素
// *   3.比较当前元素和前一个元素
// *   4.修改原数组中的值
// *   5.与当前元素有关的聚合
// */
// arr.forEach(function(elem, index, array) {
//   // 如果不是最后一个元素
//   if (index < array.length - 1) {
//     console.log(`${elem} 的下一个是 ${array[index + 1]}`);
//   }
// });

// map
// let arr = [1, 2, 3, 4]
// let result = arr.map(function(value){
//     value += 1
//     // console.log(value)
//     return value
// })
// console.log(arr, result)

// filter
// let arr = [1, 2, 3, 4]
// let result = arr.filter(function (value) {
//     // console.log(value)
//     return value == 2
// })
// console.log(arr, result)

// some
// let arr = [1, 2, 3, 4]
// let result = arr.some(function (value) {
//     return value == 4
// })
// console.log(arr, result)

// every
// let arr = [1, 2, 3, 4]
// let result = arr.every(function (value) {
//     return value == 2
// })
// console.log(arr, result)

// reduce
// let arr = [1, 2, 3,2, 4]
// let sum = arr.reduce(function(prev, cur, index, array){
//     return prev + cur
// }, 0)
// console.log(sum)
// let max = arr.reduce(function(prev, cur){
//     return Math.max(prev, cur)
// })
// console.log(max)

// let res = arr.reduce(function(prev, cur){
//     prev.indexOf(cur) == -1 && prev.push(cur)
//     return prev
// }, [])
// console.log(res)

// let res = arr.reduce(function(prev, cur){
//     prev.indexOf(cur) == -1 && prev.push(cur)
//     return prev
// }, [])
// console.log(res)

// let arr = [1, 2, 3, 2, 4]
// // Array.prototype.foo = function(){
// //     console.log('foo')
// // }
// // for(let index in arr){
// //     console.log(index, arr[index])
// // }

// // let res = arr.find(function (value) {
// //     return value == 9
// // })
// // console.log(arr, res)

// // findIndex
// let res = arr.findIndex(function (value) {
//     return value == 8
// })
// console.log(arr, res)

// for of
// let arr = [1, 2, 3,  4]
// for(let [index, item] of arr.entries()){
//     console.log(index, item)
// }