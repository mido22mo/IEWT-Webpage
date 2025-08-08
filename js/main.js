$(document).ready(function(){
    // Owl Carousel initialization
    $(".owl-carousel").owlCarousel({
        items: 3,
        loop: true,
        margin: 10,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 1
            },
            1000: {
                items: 3
            }
        }
    });
});
    $(document).ready(function () {
        $('.navbar-nav .nav-link, .navbar-nav .btn1').on('click', function() {
            $('.navbar-collapse').collapse('hide');
        });
    });

// === Modern UI: Fade-in on scroll for sections, cards, navbar, and footer ===
document.addEventListener('DOMContentLoaded', function() {
    var fadeEls = document.querySelectorAll('section, .card, .navbar, .footer, .footer-pro');
    if ('IntersectionObserver' in window) {
        var fadeInObs = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'none';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        fadeEls.forEach(function(el) {
            fadeInObs.observe(el);
        });
    } else {
        // Fallback for old browsers
        fadeEls.forEach(function(el) {
            el.style.opacity = 1;
            el.style.transform = 'none';
        });
    }

    // Navbar shadow on scroll
    var navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
});







