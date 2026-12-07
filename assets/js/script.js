var swiper = new Swiper(".mySwiper", {
    // Default: show 2 slides (desktop)
    slidesPerView: 2,
    spaceBetween: 30,
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    // Responsive breakpoints
    breakpoints: {
        // Mobile: 1 slide
        0: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        // Tablet: 2 slides
        768: {
            slidesPerView: 2,
            spaceBetween: 24,
        },
        // Desktop: 4 slides (show all)
        1025: {
            slidesPerView: 4,
            spaceBetween: 30,
        }
    }
});