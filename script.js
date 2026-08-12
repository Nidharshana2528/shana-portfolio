/* =====================================
   SHANA PREMIUM PORTFOLIO
   JAVASCRIPT
===================================== */


/* =====================================
   LOADER
===================================== */

window.addEventListener("load", () => {

    const loader =
        document.querySelector(".loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 1200);

});


/* =====================================
   CUSTOM CURSOR
===================================== */

const cursor =
    document.querySelector(".cursor");

const cursorRing =
    document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;


document.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursor.style.left =
        mouseX + "px";

    cursor.style.top =
        mouseY + "px";

});


function animateCursor() {

    ringX +=
        (mouseX - ringX) * 0.12;

    ringY +=
        (mouseY - ringY) * 0.12;

    cursorRing.style.left =
        ringX + "px";

    cursorRing.style.top =
        ringY + "px";

    requestAnimationFrame(
        animateCursor
    );

}

animateCursor();


/* =====================================
   CURSOR HOVER
===================================== */

const clickableElements =
    document.querySelectorAll(
        "a, button, .project-image, .card"
    );


clickableElements.forEach((element) => {

    element.addEventListener(
        "mouseenter",
        () => {

            cursorRing.style.width =
                "60px";

            cursorRing.style.height =
                "60px";

        }
    );


    element.addEventListener(
        "mouseleave",
        () => {

            cursorRing.style.width =
                "35px";

            cursorRing.style.height =
                "35px";

        }
    );

});


/* =====================================
   HEADER SCROLL
===================================== */

const header =
    document.querySelector("#header");


window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add(
            "scrolled"
        );

    } else {

        header.classList.remove(
            "scrolled"
        );

    }

});


/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "active"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(
    (element) => {

        revealObserver.observe(
            element
        );

    }
);


/* =====================================
   PARALLAX HERO
===================================== */

const heroImage =
    document.querySelector(
        ".hero-image"
    );


window.addEventListener(
    "scroll",
    () => {

        if (!heroImage) return;

        const scroll =
            window.scrollY;

        if (scroll < window.innerHeight) {

            heroImage.style.transform =
                `scale(1)
                 translateY(${scroll * 0.15}px)`;

        }

    }
);


/* =====================================
   PROJECT IMAGE PARALLAX
===================================== */

const projectImages =
    document.querySelectorAll(
        ".project-image img"
    );


window.addEventListener(
    "scroll",
    () => {

        projectImages.forEach(
            (image) => {

                const rect =
                    image.getBoundingClientRect();

                const center =
                    window.innerHeight / 2;

                const distance =
                    rect.top - center;

                const movement =
                    distance * -0.03;

                image.style.transform =
                    `scale(1.04)
                     translateY(${movement}px)`;

            }
        );

    }
);


/* =====================================
   NUMBER COUNTER
===================================== */

const stats =
    document.querySelectorAll(
        ".stat strong"
    );


const statObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting)
                    return;

                const element =
                    entry.target;

                const target =
                    Number(
                        element.dataset.target
                    );

                let current = 0;

                const duration = 1600;

                const increment =
                    target /
                    (duration / 16);


                function updateCounter() {

                    current += increment;

                    if (current < target) {

                        element.textContent =
                            Math.floor(current);

                        requestAnimationFrame(
                            updateCounter
                        );

                    } else {

                        element.textContent =
                            target;

                    }

                }

                updateCounter();

                statObserver.unobserve(
                    element
                );

            });

        },
        {
            threshold: 0.7
        }
    );


stats.forEach(
    (stat) => {

        statObserver.observe(stat);

    }
);


/* =====================================
   SMOOTH NAVIGATION
===================================== */

const navLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


navLinks.forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            const targetID =
                link.getAttribute("href");

            if (
                targetID === "#" ||
                !targetID
            ) {
                return;
            }

            const target =
                document.querySelector(
                    targetID
                );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }
    );

});


/* =====================================
   PROJECT IMAGE MOUSE EFFECT
===================================== */

const projects =
    document.querySelectorAll(
        ".project-image"
    );


projects.forEach((project) => {

    project.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                project.getBoundingClientRect();

            const x =
                event.clientX -
                rect.left;

            const y =
                event.clientY -
                rect.top;

            const rotateX =
                ((y - rect.height / 2) /
                    rect.height) * -3;

            const rotateY =
                ((x - rect.width / 2) /
                    rect.width) * 3;


            project.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)`;

        }
    );


    project.addEventListener(
        "mouseleave",
        () => {

            project.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        }
    );

});


/* =====================================
   BLUEPRINT MOUSE MOVEMENT
===================================== */

const blueprint =
    document.querySelector(
        ".blueprint"
    );

const blueprintLines =
    document.querySelector(
        ".blueprint-lines"
    );


if (blueprint) {

    blueprint.addEventListener(
        "mousemove",
        (event) => {

            const x =
                (event.clientX /
                    window.innerWidth - .5);

            const y =
                (event.clientY /
                    window.innerHeight - .5);


            blueprintLines.style.transform =
                `translate(
                    ${x * 20}px,
                    ${y * 20}px
                )`;

        }
    );

}


/* =====================================
   TEXT MAGNET EFFECT
===================================== */

const magneticButtons =
    document.querySelectorAll(
        ".gold-btn, .outline-btn, .header-btn"
    );


magneticButtons.forEach(
    (button) => {

        button.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    button.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;

                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                button.style.transform =
                    `translate(
                        ${x * .12}px,
                        ${y * .12}px
                    )`;

            }
        );


        button.addEventListener(
            "mouseleave",
            () => {

                button.style.transform =
                    "translate(0,0)";

            }
        );

    }
);


/* =====================================
   IMAGE LOADING EFFECT
===================================== */

const images =
    document.querySelectorAll("img");


images.forEach((image) => {

    image.addEventListener(
        "load",
        () => {

            image.classList.add(
                "loaded"
            );

        }
    );

});


/* =====================================
   CONSOLE
===================================== */

console.log(
    "SHANA — Premium Architecture Portfolio Loaded."
);