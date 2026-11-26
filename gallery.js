document.addEventListener("DOMContentLoaded", function () {
    const track = document.getElementById("slider-track");
    const items = track ? Array.from(track.querySelectorAll(".slider-item")) : [];
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const pagerEl = document.getElementById("slider-pager");
    const pagerInfo = document.getElementById("pager-info");

    if (!track || items.length === 0 || !prevBtn || !nextBtn || !pagerEl) {
        return;
    }

    let currentPage = 0;

    function getPerPage() {
        return window.innerWidth >= 768 ? 3 : 1;
    }

    function getTotalPages() {
        return Math.ceil(items.length / getPerPage());
    }

    function renderPager(totalPages) {
        pagerEl.innerHTML = "";
        for (let i = 0; i < totalPages; i += 1) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "pager-dot" + (i === currentPage ? " active" : "");
            dot.setAttribute("aria-label", "Страница " + (i + 1));
            dot.addEventListener("click", function () {
                currentPage = i;
                updateSlider();
            });
            pagerEl.appendChild(dot);
        }
    }

    function updateSlider() {
        const perPage = getPerPage();
        const totalPages = getTotalPages();

        if (currentPage >= totalPages) {
            currentPage = totalPages - 1;
        }
        if (currentPage < 0) {
            currentPage = 0;
        }

        const stepIndex = currentPage * perPage;
        const remainder = items.length % perPage;
        const isLastPartialPage = currentPage === totalPages - 1 && remainder > 0 && perPage > 1;
        const centerOffsetPercent = isLastPartialPage
            ? ((perPage - remainder) * (100 / perPage)) / 2
            : 0;

        const shiftPercent = -(stepIndex * (100 / perPage)) + centerOffsetPercent;

        track.style.transform = "translateX(" + shiftPercent + "%)";

        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage >= totalPages - 1;

        renderPager(totalPages);

        if (pagerInfo) {
            pagerInfo.textContent = "Страница " + (currentPage + 1) + " из " + totalPages;
        }
    }

    prevBtn.addEventListener("click", function () {
        if (currentPage > 0) {
            currentPage -= 1;
            updateSlider();
        }
    });

    nextBtn.addEventListener("click", function () {
        const totalPages = getTotalPages();
        if (currentPage < totalPages - 1) {
            currentPage += 1;
            updateSlider();
        }
    });

    window.addEventListener("resize", updateSlider);

    updateSlider();
});
