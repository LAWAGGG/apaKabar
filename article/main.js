let title = document.getElementById("title")
let category = document.getElementById("category")
let articleImage = document.getElementById("articleImage")
let date = document.getElementById("date")
let author = document.getElementById("author")
let bodyContent = document.getElementById("bodyContent")
let visitedCount = document.getElementById("visitedCount")
let tags = document.getElementById("tags")
let relatedPosts = document.getElementById("relatedPosts")
let content = document.querySelector(".content")
let topBar = document.querySelector(".topBar")
let navBar = document.querySelector(".navBar")
let btnBookmark = document.getElementById("btnBookmark")
let app = document.querySelector(".app")

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || []

let slug = localStorage.getItem("slug")

function applySystemTheme() {
    const isDark = window.matchMedia("(prefers-color-scheme:dark)").matches
    if (isDark) {
        content.classList.add("dark")
        navBar.classList.add("dark")
        app.classList.add("dark")
        topBar.classList.add("dark")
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
        app.classList.add("dark")

        topBar.classList.add("dark")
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

let postId = 0
let isAlreadyBooked
let bookId = 0
async function fetchArticle() {
    const res = await fetch(`http://127.0.0.1:8000/api/v1/posts/${slug}`)
    const data = await res.json()
    let resData = data.data
    postId = resData.id
    title.innerText = resData.title
    articleImage.src = resData.thumbnail
    date.innerText = resData.published_at
    category.innerText = resData.category.name
    author.innerText = resData.author
    bodyContent.innerText = resData.content
    resData.tags.forEach(el => {
        let p = document.createElement("p")
        p.textContent = "#" + el
        tags.append(p)
    });

    resData.related_posts.forEach((el) => {
        let card = document.createElement("div")
        card.className = "card"

        let title = document.createElement("h2")
        title.textContent = el.title

        card.append(title)

        card.addEventListener("click", (e) => {
            localStorage.setItem("slug", el.slug)
            window.location.href = "/article"
        })

        relatedPosts.append(card)
    })

    isAlreadyBooked = bookmarks.find(b => b.post_id == resData.id)
    if (isAlreadyBooked != null) {
        bookId = isAlreadyBooked.id
        btnBookmark.textContent = "Remove Bookmark"
    }
}

async function checkBooked() {
    const res = await fetch(`http://127.0.0.1:8000/api/v1/posts/${slug}`)
    const data = await res.json()
    let resData = data.data

    isAlreadyBooked = bookmarks.find(b => b.post_id == resData.id)
    if (isAlreadyBooked != null) {
        bookId = isAlreadyBooked.id
        btnBookmark.textContent = "Remove Bookmark"
    }
}

btnBookmark.addEventListener("click", (e) => {
    console.log(isAlreadyBooked)
    checkBooked()
    if (isAlreadyBooked != null || isAlreadyBooked != undefined) {
        let i = bookmarks.findIndex(b => b.id == bookId)
        bookmarks.splice(i, 1)
        localStorage.setItem("bookmarks", JSON.stringify(bookmarks))
        btnBookmark.textContent = "Bookmark"
    } else {
        let data = {
            id: bookmarks.length == 0 ? 1 : bookmarks[bookmarks.length - 1].id + 1,
            post_id: postId
        }

        btnBookmark.textContent = "Remove Bookmark"
        bookmarks.push(data)
        localStorage.setItem("bookmarks", JSON.stringify(bookmarks))
    }
})

fetchArticle()

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js")
}