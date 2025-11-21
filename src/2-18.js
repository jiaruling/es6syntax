// let reg = /abc/gi;
// console.log(reg.flags);

// let re =new RegExp(/abc/gi, 'i');
// console.log(re)

// let str = "a1b2c3";
// let reg = /\d/g;

// console.log(str.match(reg));
// console.log(/abc/i.test("ABC"))

// let str = `hello
// world`;

// console.log(/^world/.test(str));   // false
// console.log(/^world/m.test(str));  // true

// console.log(/^.$/u.test("😀"))

// let str = "aaa_aaa";

// let reG = /a+/g;
// let reY = /a+/y;

// console.log(reG.exec(str));  // "aaa"
// console.log(reG.exec(str));  // "aaa"（跳过 _，继续匹配第二段）

// console.log(reY.exec(str));  // "aaa"
// console.log(reY.exec(str));  // null（粘连失败，因为 next 是 "_"）

// const reg = /(\d+)/g;
// let m;

// while (m = reg.exec("a1b22c333")) {
//     console.log(m[1]); // 1 → 22 → 333
// }

console.log("aabc123abc".match(/abc/))

// for (let m of "a1b22".matchAll(/(\d+)/g)) {
//     console.log(m[1]); // 1 → 22
// }

console.log("abc123".search(/\d/))

console.log("abc123".replace(/\d+/g, "***"))
console.log("2024-01-02".split(/-/))