const appartment_items = document.querySelectorAll(".coolButton");

appartment_items.forEach(el => {
    el.addEventListener("click", function(event) {
        window.location.href = "/object.html"
    });
});