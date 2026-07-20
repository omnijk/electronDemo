// 本文件是入口文件，在package.json中指定的
const { app, BrowserWindow } = require('electron')
// app：整个应用程序的控制对象，负责管理应用的生命周期（启动、退出等）
// BrowserWindow类：用于创建和控制浏览器窗口

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600
  })

  win.loadFile('index.html')
  // 加载并显示本地文件，路径相对于入口文件的位置
  // 99%都是html文件，不可以加载图片，svg可以直接显示
}

// app.whenReady()等待electron应用完成初始化（变成reslove），返回一个promise
// 监听并等待app的ready事件
app.whenReady().then(() => {
  createWindow()
})