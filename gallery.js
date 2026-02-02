const preview = document.getElementById("preview");
const thumbnails = document.querySelectorAll(".thumb");

thumbnails.forEach(thumb => {
    thumb.addEventListener("click", () => {
        preview.style.opacity = "0";

        setTimeout(() => {
            preview.src = thumb.src.replace("160/100", "800/500");
            preview.style.opacity = "1";
        }, 200);

        thumbnails.forEach(t => t.classList.remove("active"));
        thumb.classList.add("active");
    });
});
