document.addEventListener("DOMContentLoaded", function() {
    console.log("🔥 JS загружен — MMA сайт работает");

    const images = document.querySelectorAll(".image-card");
    const counterSpan = document.getElementById("image-counter");
    if (counterSpan) counterSpan.innerText = images.length;

    let totalLikes = 0;
    const totalLikesSpan = document.getElementById("total-likes");
    const likeBtns = document.querySelectorAll(".like-btn");

    function updateTotalLikes() {
        totalLikes = 0;
        document.querySelectorAll(".like-count").forEach(span => {
            totalLikes += parseInt(span.innerText) || 0;
        });
        if (totalLikesSpan) totalLikesSpan.innerText = totalLikes;
    }

    likeBtns.forEach(btn => {
        const countSpan = btn.querySelector(".like-count");
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            let likes = parseInt(countSpan.innerText);
            if (btn.classList.contains("liked")) {
                likes--;
                btn.classList.remove("liked");
                btn.querySelector("i").classList.remove("fas");
                btn.querySelector("i").classList.add("far");
            } else {
                likes++;
                btn.classList.add("liked");
                btn.querySelector("i").classList.remove("far");
                btn.querySelector("i").classList.add("fas");
            }
            countSpan.innerText = likes;
            updateTotalLikes();
        });
    });

    updateTotalLikes();

    const gridBtn = document.getElementById("grid-view");
    const listBtn = document.getElementById("list-view");
    const galleryGrid = document.querySelector(".gallery-grid");

    if (gridBtn && listBtn && galleryGrid) {
        gridBtn.addEventListener("click", () => {
            galleryGrid.classList.remove("list-view");
            gridBtn.classList.add("active");
            listBtn.classList.remove("active");
        });
        listBtn.addEventListener("click", () => {
            galleryGrid.classList.add("list-view");
            listBtn.classList.add("active");
            gridBtn.classList.remove("active");
        });
    }

    const filterBtns = document.querySelectorAll(".filter-btn");
    const allCards = document.querySelectorAll(".image-card");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter");
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            allCards.forEach(card => {
                if (filter === "all" || card.getAttribute("data-category") === filter) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
});