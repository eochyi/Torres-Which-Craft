// hahaha tabang mga IT entities

// Which Craft - Creator Dashboard Slot Toggle

document.addEventListener("DOMContentLoaded", function () {
    const setOpenBtn = document.getElementById("setOpenBtn");
    const setClosedBtn = document.getElementById("setClosedBtn");
    const statusBadge = document.getElementById("statusBadge");
    const statusMessage = document.getElementById("statusMessage");
    const slotCounter = document.getElementById("slotCounter");
    const activeQueueCount = document.getElementById("activeQueueCount");
    const queueSubtext = document.getElementById("queueSubtext");

    if (!setOpenBtn || !setClosedBtn || !statusBadge) {
        return;
    }

    setOpenBtn.addEventListener("click", function () {
        setOpenBtn.classList.add("active-open");
        setClosedBtn.classList.remove("active-closed");

        statusBadge.textContent = "● Open for Commissions";
        statusBadge.classList.remove("is-closed");
        statusBadge.classList.add("is-open");

        if (slotCounter) {
            slotCounter.textContent = "2 of 5 Slots Taken";
        }
        if (statusMessage) {
            statusMessage.textContent = "Clients can currently submit custom commission requests to your queue.";
        }
        if (activeQueueCount) {
            activeQueueCount.textContent = "2 Slots";
        }
        if (queueSubtext) {
            queueSubtext.textContent = "3 open spots remaining";
        }
    });

    setClosedBtn.addEventListener("click", function () {
        setClosedBtn.classList.add("active-closed");
        setOpenBtn.classList.remove("active-open");

        statusBadge.textContent = "● Closed for Commissions";
        statusBadge.classList.remove("is-open");
        statusBadge.classList.add("is-closed");

        if (slotCounter) {
            slotCounter.textContent = "5 of 5 Slots Taken";
        }
        if (statusMessage) {
            statusMessage.textContent = "Commission intake is paused while you finish active queue pieces.";
        }
        if (activeQueueCount) {
            activeQueueCount.textContent = "5 Slots";
        }
        if (queueSubtext) {
            queueSubtext.textContent = "0 open spots remaining";
        }
    });
});

