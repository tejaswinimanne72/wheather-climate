const API_KEY = "dduSn48iqxLnJm2WH7u36DoBbrZQzBlb1vxeBEQoPI62WDZlcbgI1WnQ";

let page = 1;
let query = "nature";

const gallery = document.getElementById("gallery");
const loadMoreBtn = document.getElementById("loadMore");

async function fetchImages() {
    const url = `https://api.pexels.com/v1/search?query=${query}&per_page=20&page=${page}`;

    const response = await fetch(url, {
        headers: {
            Authorization: API_KEY
        }
    });

    const data = await response.json();
    displayImages(data.photos);
}

function displayImages(photos) {
    photos.forEach(photo => {
        const img = document.createElement("img");
        img.src = photo.src.medium;

        img.onclick = () => {
            window.open(photo.src.original, "_blank");
        };

        gallery.appendChild(img);
    });
}

function searchImages() {
    query = document.getElementById("searchInput").value;
    page = 1;
    gallery.innerHTML = "";
    fetchImages();
}

loadMoreBtn.addEventListener("click", () => {
    page++;
    fetchImages();
});

// Load default images
fetchImages();