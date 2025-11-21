const oBtn = document.querySelector('#btn')
// 当点击的时候再去加载模块
oBtn.addEventListener('click', () => {
    import('./ajax').then(mod => {
        // console.log(mod)
        mod.default('static/a.json', res => {
            console.log(res)
        })
    })
})