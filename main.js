window.location.href = '/home/index.html'

window.addEventListener("load",(e)=>{
    window.location.href = '/home/index.html'
})

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js")
}