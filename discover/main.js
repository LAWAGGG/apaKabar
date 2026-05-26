let inputSearch = document.getElementById("inputSearch")
let selectCategory = document.getElementById("selectCategory")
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
        inputSearch.classList.add("dark")
        selectCategory.classList.add("dark")
        app.classList.add("dark")

    } else if (theme == "system") {
        applySystemTheme()
    } else {
        content.classList.remove("dark")
        navBar.classList.remove("dark")
        topBar.classList.remove("dark")
        inputSearch.classList.remove("dark")
        selectCategory.classList.remove("dark")
        app.classList.remove("dark")

    }
}

function applySystemTheme() {
    const isDark = window.matchMedia("(prefers-color-scheme:dark)").matches
    if (isDark) {
        content.classList.add("dark")
        navBar.classList.add("dark")
        topBar.classList.add("dark")
        inputSearch.classList.add("dark")
        selectCategory.classList.add("dark")
        app.classList.add("dark")

    } else {
        content.classList.remove("dark")
        navBar.classList.remove("dark")
        topBar.classList.remove("dark")
        inputSearch.classList.remove("dark")
        selectCategory.classList.remove("dark")
        app.classList.remove("dark")

    }
}

changeTheme()
let cards = document.getElementById("cards")

async function fetchCategories() {
    const res = await fetch(`http://127.0.0.1:8000/api/v1/categories`)
    const data = await res.json()
    data.data.forEach((el) => {
        let opt = document.createElement("option")
        opt.value = el.slug
        opt.innerText = el.name

        selectCategory.append(opt)
    })
}

let timeout
inputSearch.addEventListener("input", (e) => {
    clearInterval(timeout)

    timeout = setTimeout(() => {
        cards.innerHTML = ''
        page = 1
        page = 1
        loading = false
        isEnd = false
        fetchArticles()
    }, 500);
})

selectCategory.addEventListener("input", (e) => {
    cards.innerHTML = ''
    page = 1
    loading = false
    isEnd = false
    fetchArticles()
})

let page = 1
let loading = false
let isEnd = false

function handleScroll() {
    if (content.scrollTop + content.clientHeight >= content.scrollHeight - 100) {
        if (!loading && !isEnd) {
            page++
            fetchArticles()
            console.log(page)
        }
    }
}

content.addEventListener("scroll", (e) => handleScroll())

async function fetchArticles() {
    loading = true
    const params = new URLSearchParams()
    params.append("page", page)
    params.append("per_page", 3)
    if (inputSearch.value != "") params.append("search", inputSearch.value)
    if (selectCategory.value != "") params.append("search", selectCategory.value)
    const res = await fetch(`http://127.0.0.1:8000/api/v1/posts?${params.toString()}`)
    const data = await res.json()

    if (data.data.length == 0) {
        isEnd = true
    }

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
        }
        else {
            card.classList.remove("dark")
        }

        let textContent = document.createElement("div")
        textContent.className = "textContent"

        let h3 = document.createElement("h3")
        h3.textContent = el.title

        let category = document.createElement("p")
        category.innerText = el.category.name

        let image = document.createElement("img")
        image.src = el.thumbnail

        textContent.append(h3)
        textContent.append(category)

        card.addEventListener("click", (e) => {
            localStorage.setItem("slug", el.slug)
            window.location.href = "/article"
        })

        card.append(image)
        card.append(textContent)
        cards.append(card)
    });
    loading = false
}

fetchCategories()
fetchArticles()

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js")
}