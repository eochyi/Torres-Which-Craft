// tabang tabang tabanggg

const cards = document.querySelectorAll(".art-item");

for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const overlay = card.querySelector(".ask-commission-overlay");
    const yesBtn = card.querySelector(".ask-yes-btn");
    const noBtn = card.querySelector(".ask-no-btn");
    const artistText = card.querySelector(".artist-byline").textContent;

    if (!overlay || !yesBtn || !noBtn) {
        continue;
    }

    card.addEventListener("click", function () {
        // Hide other open overlays first
        const allOverlays = document.querySelectorAll(".ask-commission-overlay");
        for (let j = 0; j < allOverlays.length; j++) {
            allOverlays[j].style.display = "none";
        }

        overlay.style.display = "flex";
    });

    yesBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        window.location.href = "dashboard.html?artist=" + encodeURIComponent(artistText);
    });

    noBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        overlay.style.display = "none";
    });
}