// JSON 超集
// \u2029 段分割符
// \u2028 行分隔符
// eval执行字符串代码
// eval('var str="imooc";\u2029 function foo(){return str;}')
// console.log(foo())

// 解析范围：0xD800~0xDfff
// 弥补了字符范围的显示问题
console.log(JSON.stringify('\uD83D\uDE0E')) // emoji
console.log(JSON.stringify('\uD83D'))