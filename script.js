document.addEventListener("DOMContentLoaded", () => {

    const menuOpenButton = document.querySelector("#menu-open-button");
    const menuCloseButton = document.querySelector("#menu-close-button");

    if (!menuOpenButton || !menuCloseButton) {
        console.error("Menu buttons missing in HTML");
        return;
    }

    menuOpenButton.addEventListener("click", () => {
        document.body.classList.add("show-mobile-menu");
    });

    menuCloseButton.addEventListener("click", () => {
        document.body.classList.remove("show-mobile-menu");
    });

    // Swiper safe init
    if (typeof Swiper !== "undefined") {
        new Swiper('.slider-wrapper', {
            loop: true,
            grabCursor: true,
            spaceBetween: 25,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

});
