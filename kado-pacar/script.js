const questions = [
    "Selamat datang! Siap untuk kejutan kecil?",
    "Pertama, apakah aku orang paling keren yang pernah kamu temui? 😎",
    "Hehe, oke. Terus, apakah kamu suka kalau aku ngasih kejutan seru kayak gini? ✨",
    "Hmm... Kalau gitu, apakah kamu bangga jadi pacar aku? ❤️",
    "Terakhir... apakah kamu sayang banget sama aku? 🥰"
];

let currentQuestionIndex = 0;
let currentSlideIndex = 0;

const questionText = document.getElementById('question-text');
const noBtn = document.getElementById('no-btn');
const quizContainer = document.getElementById('quiz-container');
const galleryContainer = document.getElementById('gallery-container');
const sliderTrack = document.getElementById('slider-track');
const captionText = document.getElementById('caption-text');

// Event listener untuk tombol Tidak
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton);

function moveNoButton() {
    // Tambahkan kelas 'moved' agar posisinya menjadi fixed di layar saat pertama kali disentuh/didekati
    if (!noBtn.classList.contains('moved')) {
        noBtn.classList.add('moved');
    }

    const padding = 50; 
    const maxLeft = window.innerWidth - noBtn.offsetWidth - padding;
    const maxTop = window.innerHeight - noBtn.offsetHeight - padding;

    const randomLeft = Math.max(padding, Math.floor(Math.random() * maxLeft));
    const randomTop = Math.max(padding, Math.floor(Math.random() * maxTop));

    noBtn.style.left = randomLeft + 'px';
    noBtn.style.top = randomTop + 'px';

    const texts = ["Tidak", "Eitss!", "Gak bisa!", "Salah tombol!", "Coba lagi 😜", "Iya aja deh~"];
    noBtn.innerText = texts[Math.floor(Math.random() * texts.length)];
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        questionText.innerText = questions[currentQuestionIndex];
        
        // Reset tombol Tidak ke posisi semula (sejajar di tengah dengan tombol Iya)
        noBtn.classList.remove('moved');
        noBtn.style.left = '';
        noBtn.style.top = '';
        noBtn.innerText = "Tidak";
        
        quizContainer.style.transform = "scale(0.95)";
        setTimeout(() => {
            quizContainer.style.transform = "scale(1)";
        }, 100);

    } else {
        quizContainer.classList.add('hide');
        noBtn.style.display = 'none';
        
        shuffleSlides();
        galleryContainer.classList.remove('hide');
        updateSlider(); // Tampilkan gambar & caption pertama
    }
}

// === FUNGSI SLIDER & SHUFFLE ===

function shuffleSlides() {
    const slides = Array.from(sliderTrack.children);
    for (let i = slides.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        sliderTrack.appendChild(slides[j]);
    }
}

function updateSlider() {
    const slides = Array.from(sliderTrack.children);
    const totalSlides = slides.length;

    if (currentSlideIndex >= totalSlides) currentSlideIndex = 0;
    if (currentSlideIndex < 0) currentSlideIndex = totalSlides - 1;

    // Geser gambar
    sliderTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;

    // Ambil alt dari gambar aktif dan tampilkan di caption bawah
    const activeImg = slides[currentSlideIndex].querySelector('img');
    if (activeImg) {
        captionText.innerText = activeImg.getAttribute('alt') || '';
    }
}

function nextSlide() {
    currentSlideIndex++;
    updateSlider();
}

function prevSlide() {
    currentSlideIndex--;
    updateSlider();
}

// === FITUR SWIPE UNTUK HP ===
let startX = 0;
let endX = 0;

sliderTrack.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
});

sliderTrack.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

function handleSwipe() {
    const threshold = 50;
    if (startX - endX > threshold) {
        nextSlide();
    } else if (endX - startX > threshold) {
        prevSlide();
    }
}