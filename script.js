let gallery = document.getElementById("gallery");
let music = document.getElementById("music");

window.onload = loadImages;

function addImage() {
    let file = document.getElementById("upload").files[0];
    let title = document.getElementById("title").value;
    let desc = document.getElementById("desc").value;

    let reader = new FileReader();

    reader.onload = function(e) {
        let data = {
            img: e.target.result,
            title: title,
            desc: desc,
            likes: 0
        };

        saveToStorage(data);
        displayImage(data);
    };

    if (file) reader.readAsDataURL(file);
}

function displayImage(data) {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
        <img src="${data.img}" onclick="openFullscreen(this)">
        <h3>${data.title}</h3>
        <p>${data.desc}</p>
        <button onclick="like(this)">❤️ ${data.likes}</button>
        <button onclick="deleteCard(this)">🗑️</button>
    `;

    gallery.appendChild(div);
}

function like(btn) {
    let count = btn.innerText.split(" ")[1];
    count++;
    btn.innerText = "❤️ " + count;
}

function deleteCard(btn) {
    btn.parentElement.remove();
    localStorage.clear(); // simple reset
}

function saveToStorage(data) {
    let items = JSON.parse(localStorage.getItem("gallery")) || [];
    items.push(data);
    localStorage.setItem("gallery", JSON.stringify(items));
}

function loadImages() {
    let items = JSON.parse(localStorage.getItem("gallery")) || [];
    items.forEach(displayImage);
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

function openFullscreen(img) {
    document.getElementById("fullscreen").style.display = "flex";
    document.getElementById("full-img").src = img.src;
}

function closeFullscreen() {
    document.getElementById("fullscreen").style.display = "none";
}

function toggleMusic() {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}