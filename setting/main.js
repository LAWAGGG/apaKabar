let btnLight = document.getElementById("btnLight")
let btnDark = document.getElementById("btnDark")
let btnSystem = document.getElementById("btnSystem")
let categories = document.getElementById("categories")
let content = document.getElementById("content")
let topBar = document.querySelector(".topBar")
let navBar = document.querySelector(".navBar")
let app = document.querySelector(".app")

let selectedCategory = localStorage.getItem("selected_category") || null

btnLight.addEventListener("click", (e) => {
    localStorage.setItem("theme", "light")
    content.classList.remove("dark")
    navBar.classList.remove("dark")
    topBar.classList.remove("dark")
    app.classList.remove("dark")
})
btnDark.addEventListener("click", (e) => {
    localStorage.setItem("theme", "dark")
    content.classList.add("dark")
    navBar.classList.add("dark")
    topBar.classList.add("dark")
    app.classList.add("dark")
})
btnSystem.addEventListener("click", (e) => {
    localStorage.setItem("theme", "system")
    applySystemTheme()
})

function applySystemTheme() {
    const isDark = window.matchMedia("(prefers-color-scheme:dark)").matches
    if (isDark) {
        content.classList.add("dark")
        navBar.classList.add("dark")
        topBar.classList.add("dark")
        app.classList.add("dark")
    } else {
        content.classList.remove("dark")
        navBar.classList.remove("dark")
        topBar.classList.remove("dark")
        app.classList.remove("dark")
    }
}

let theme = localStorage.getItem("theme") || "light"
function changeTheme() {
    if (theme == "dark") {
        content.classList.add("dark")
        navBar.classList.add("dark")
        topBar.classList.add("dark")
        app.classList.add("dark")
    } else if (theme == "system") {
        applySystemTheme()
    } else {
        content.classList.remove("dark")
        navBar.classList.remove("dark")
        topBar.classList.remove("dark")
        app.classList.remove("dark")
    }
}

changeTheme()

async function fetchCategories() {
    const res = await fetch("http://127.0.0.1:8000/api/v1/categories")
    const data = await res.json()

    let resData = data.data
    resData.forEach(data => {
        let card = document.createElement("div")
        card.className = "selectCard"
        let radio = document.createElement("input")
        radio.type = "radio"
        radio.name = "category"

        if (data.slug == selectedCategory) radio.checked = true

        radio.addEventListener("change", () => {
            localStorage.setItem("selected_category", data.slug)
        })

        let p = document.createElement("p")
        p.textContent = data.name

        card.append(radio)
        card.append(p)
        categories.append(card)
    });
}

fetchCategories()

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js")
}