const images = [
    "https://png.pngtree.com/png-clipart/20250128/original/pngtree-monkey-picture-png-image_20308762.png",
    "https://png.pngtree.com/png-clipart/20250131/original/pngtree-monkey-picture-png-image_20308758.png",
    "https://png.pngtree.com/png-clipart/20241124/original/pngtree-animal-monkey-png-image_17290800.png"
];

let currentIndex = 0;

const sliderImg = document.getElementById("slider-img");
const sliderCounter = document.getElementById("slider-counter");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function updateSlider() {
    sliderImg.src = images[currentIndex];
    sliderCounter.innerText = `Изображение ${currentIndex + 1} из ${images.length}`;
}

nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    updateSlider();
});

prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    updateSlider();
});

updateSlider();