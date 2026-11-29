const ACCESS_KEY = "YOUR_ACCESS_KEY";
const API_URL = "https://api.unsplash.com/search/photos";

const searchInput = document.getElementById("search-input");
const xhrBtn = document.getElementById("xhr-btn");
const fetchPromisesBtn = document.getElementById("fetch-promises-btn");
const fetchAsyncBtn = document.getElementById("fetch-async-btn");
const resultsDiv = document.getElementById("results");

function displayImages(photos) {
    resultsDiv.innerHTML = "";
    if (!Array.isArray(photos)) {
        return;
    }
    photos.forEach((photo) => {
        const img = document.createElement("img");
        img.src = photo.urls.small;
        img.alt = photo.alt_description || "";
        resultsDiv.appendChild(img);
    });
}

function searchUsingXHR(query) {
    if (!query) {
        return;
    }
    const xhr = new XMLHttpRequest();
    xhr.open("GET", `${API_URL}?query=${encodeURIComponent(query)}`);
    xhr.setRequestHeader("Authorization", "Client-ID " + ACCESS_KEY);
    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            displayImages(data.results);
        } else {
            console.error("XHR request failed:", xhr.status);
        }
    };
    xhr.onerror = function () {
        console.error("XHR network error");
    };
    xhr.send();
}

function searchUsingFetchPromises(query) {
    if (!query) {
        return;
    }
    fetch(`${API_URL}?query=${encodeURIComponent(query)}`, {
        headers: {
            Authorization: "Client-ID " + ACCESS_KEY
        }
    })
        .then((res) => {
            if (!res.ok) {
                throw new Error("HTTP status " + res.status);
            }
            return res.json();
        })
        .then((data) => {
            displayImages(data.results);
        })
        .catch((err) => {
            console.error("Fetch promises error:", err);
        });
}

async function searchUsingFetchAsync(query) {
    if (!query) {
        return;
    }
    try {
        const res = await fetch(`${API_URL}?query=${encodeURIComponent(query)}`, {
            headers: {
                Authorization: "Client-ID " + ACCESS_KEY
            }
        });
        if (!res.ok) {
            throw new Error("HTTP status " + res.status);
        }
        const data = await res.json();
        displayImages(data.results);
    } catch (err) {
        console.error("Fetch async/await error:", err);
    }
}

xhrBtn.addEventListener("click", () => {
    searchUsingXHR(searchInput.value.trim());
});

fetchPromisesBtn.addEventListener("click", () => {
    searchUsingFetchPromises(searchInput.value.trim());
});

fetchAsyncBtn.addEventListener("click", () => {
    searchUsingFetchAsync(searchInput.value.trim());
});

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchUsingFetchAsync(searchInput.value.trim());
    }
});
