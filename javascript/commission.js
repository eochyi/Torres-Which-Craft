// tabang tabang tabanggg

// Which Craft - Commission Page Interactions (Explore Feed Only)

document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll("#masonryFeed .art-item");
    const searchInput = document.getElementById("artworkSearch");
    const styleCheckboxes = document.querySelectorAll('input[name="styleFilter"]');
    const minPriceInput = document.getElementById("minPrice");
    const maxPriceInput = document.getElementById("maxPrice");
    const applyFiltersBtn = document.getElementById("applyFiltersBtn");
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");
    const emptyResultsMsg = document.getElementById("emptyResultsMsg");

    // 1. Toggle "want to commission this artist?" overlay on explore card click
    for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const overlay = card.querySelector(".ask-commission-overlay");
        const yesBtn = card.querySelector(".ask-yes-btn");
        const noBtn = card.querySelector(".ask-no-btn");
        const bylineEl = card.querySelector(".artist-byline");
        const artistText = bylineEl ? bylineEl.textContent.trim() : "Artist";

        if (!overlay || !yesBtn || !noBtn) {
            continue;
        }

        overlay.style.display = "none";

        card.addEventListener("click", function () {
            const allOverlays = document.querySelectorAll("#masonryFeed .ask-commission-overlay");
            for (let j = 0; j < allOverlays.length; j++) {
                allOverlays[j].style.display = "none";
            }
            overlay.style.display = "flex";
        });

        yesBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            window.location.href = "connect.html?artist=" + encodeURIComponent(artistText);
        });

        noBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            overlay.style.display = "none";
        });
    }

    // Helper: extract numeric price from text like "Starts at ₱1,800"
    function getCardPrice(card) {
        const priceEl = card.querySelector(".art-price");
        if (!priceEl) {
            return 0;
        }
        const digitsOnly = priceEl.textContent.replace(/[^0-9]/g, "");
        return digitsOnly ? parseInt(digitsOnly, 10) : 0;
    }

    // Helper: normalize badge text to match checkbox values
    function matchesSelectedStyles(card, selectedStyles) {
        if (selectedStyles.length === 0) {
            return true;
        }
        const badgeEl = card.querySelector(".art-badge");
        const badgeText = badgeEl ? badgeEl.textContent.toLowerCase() : "";

        for (let i = 0; i < selectedStyles.length; i++) {
            const styleVal = selectedStyles[i].replace("-", " ");
            if (badgeText.indexOf(styleVal) !== -1) {
                return true;
            }
        }
        return false;
    }

    // 2. Filter explore cards by search text, selected style chips, and min/max price
    function filterArtworks() {
        const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
        const selectedStyles = [];

        for (let i = 0; i < styleCheckboxes.length; i++) {
            if (styleCheckboxes[i].checked) {
                selectedStyles.push(styleCheckboxes[i].value.toLowerCase());
            }
        }

        const minVal = minPriceInput && minPriceInput.value !== "" ? Number(minPriceInput.value) : 0;
        const maxVal = maxPriceInput && maxPriceInput.value !== "" ? Number(maxPriceInput.value) : Infinity;

        let visibleCount = 0;

        for (let i = 0; i < cards.length; i++) {
            const card = cards[i];
            const cardText = card.textContent.toLowerCase();
            const price = getCardPrice(card);

            const matchesSearch = query === "" || cardText.indexOf(query) !== -1;
            const matchesStyle = matchesSelectedStyles(card, selectedStyles);
            const matchesPrice = price >= minVal && price <= maxVal;

            if (matchesSearch && matchesStyle && matchesPrice) {
                card.style.display = "";
                visibleCount++;
            } else {
                const overlay = card.querySelector(".ask-commission-overlay");
                if (overlay) {
                    overlay.style.display = "none";
                }
                card.style.display = "none";
            }
        }

        if (emptyResultsMsg) {
            emptyResultsMsg.hidden = visibleCount > 0;
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterArtworks);
    }

    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener("click", filterArtworks);
    }

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener("click", function () {
            if (searchInput) {
                searchInput.value = "";
            }
            for (let i = 0; i < styleCheckboxes.length; i++) {
                styleCheckboxes[i].checked = false;
            }
            if (minPriceInput) {
                minPriceInput.value = "";
            }
            if (maxPriceInput) {
                maxPriceInput.value = "";
            }
            filterArtworks();
        });
    }
});



