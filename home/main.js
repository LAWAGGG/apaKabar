let carousel = document.getElementById("carousel")
let cards = document.getElementById("cards")
let content = document.querySelector('.content')
let navBar = document.querySelector('.navBar')
let topBar = document.querySelector('.topBar')
let app = document.querySelector(".app")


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

async function fetchNews() {
    const res = await fetch("http://127.0.0.1:8000/api/v1/posts")
    const data = await res.json()

    data.data.forEach(el => {
        let card = document.createElement("div")
        card.className = "carouselCard"

        let h3 = document.createElement("h3")
        h3.textContent = el.title

        let image = document.createElement("img")
        image.src = el.thumbnail

        card.addEventListener("click", (e) => {
            localStorage.setItem("slug", el.slug)
            window.location.href = "/article"
        })

        card.append(image)
        card.append(h3)
        carousel.append(card)
    });
}

let selectedCategory = localStorage.getItem("selected_category") || null
async function fetchRecommend() {
    const params = new URLSearchParams()
    console.log(params, selectedCategory)
    if (selectedCategory != null && selectedCategory != "") params.append("category", selectedCategory)
    const res = await fetch(`http://127.0.0.1:8000/api/v1/posts?${params.toString()}`)
    const data = await res.json()

    data.data.forEach(el => {
        let card = document.createElement("div")
        card.className = "card"

        if (theme == "dark") {
            card.classList.add("dark")
        } else if (theme == "system") {
            const isDark = window.matchMedia("(prefers-color-scheme:dark)").matches
            if (isDark) {
                card.classList.add("dark")
            } else {
                card.classList.remove("dark")
            }
        } else {
            card.classList.remove("dark")
        }

        let h3 = document.createElement("h3")
        h3.textContent = el.title

        let image = document.createElement("img")
        image.src = el.thumbnail

        card.addEventListener("click", (e) => {
            localStorage.setItem("slug", el.slug)
            window.location.href = "/article"
        })

        card.append(image)
        card.append(h3)
        cards.append(card)
    });
}

fetchRecommend()
fetchNews()
changeTheme()

if (!navigator.onLine) {
    window.location.href = "/offline-mode/game.html"
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js")
}