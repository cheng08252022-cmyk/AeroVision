// 轮播图效果
const slides = document.querySelectorAll(".hero-slide");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

let currentIndex = 0;

function showSlide(index) {
    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

function nextSlide() {
    currentIndex++;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }

    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }

    showSlide(currentIndex);
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);
}

setInterval(nextSlide, 4000);


// 手机端菜单
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function() {
        navMenu.classList.toggle("active");
    });
}


// 返回顶部按钮
const backTop = document.querySelector(".back-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 400) {
        backTop.style.display = "block";
    } else {
        backTop.style.display = "none";
    }
});

if (backTop) {
    backTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}