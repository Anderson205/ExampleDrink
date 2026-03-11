document.addEventListener("DOMContentLoaded", () => {
    // SCRIPT PARA EL SECTION DRINK
    gsap.registerPlugin(ScrollTrigger);
    const isMobile = window.matchMedia("(pointer: coarse)").matches;
    const parallax = document.querySelector(".container-drink");
    const flavors = document.querySelectorAll(".flavor");
    const mainDrink = document.getElementById("mainDrink");
    const fruits = document.querySelectorAll(".fruit");
    const fruitWrappers = document.querySelectorAll(".fruit-wrapper");
    let rect = parallax.getBoundingClientRect();
    let activeFlavor = document.querySelector(".flavor.active");
    const directions = [
        { x: -200, y: -150 },
        { x: 200, y: 120 },
        { x: 180, y: -150 },
    ];

    // ANIMACIONES Y FUNCIONES DEL SECTION DEL HEADER
    gsap.from(".header-fruit-overlay", {
        y: -15,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
    });

    gsap.to(".bubbles span", {
        y: "-110vh",
        duration: () => gsap.utils.random(8, 16),
        x: () => gsap.utils.random(-30, 30),
        scale: () => gsap.utils.random(1, 1.7),
        repeat: -1,
        ease: "none",
        stagger: 2,
    });

    gsap.to(".scroll-arrow", {
        y: 18,
        opacity: 0.4,
        duration: 0.9,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
    });

    const drinkImg = document.querySelector(".header-left img");

    //1. Animación de entrada
    gsap.from(drinkImg, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        onComplete: startFloating,
    });

    //2. Animación infinita (flotar)
    function startFloating() {
        gsap.to(drinkImg, {
            y: -10,
            duration: 3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
        });

        // iniciar giros periódicos
        startSpinLoop();
    }

    //3. Giro cada cierto tiempo
    function startSpinLoop() {
        function spin() {
            const rotY = gsap.utils.random(180, 360);
            const rotX = gsap.utils.random(-20, 20);
            const rotZ = gsap.utils.random(-12, 12);
            const scale = gsap.utils.random(1, 1.2);
            const duration = gsap.utils.random(1.2, 2);

            gsap.to(drinkImg, {
                rotationY: rotY,
                rotationX: rotX,
                rotationZ: rotZ,
                yoyo: true,
                repeat: 1,
                scale: scale,
                duration: duration,
                ease: "power2.inOut",
                onComplete: () => {
                    gsap.set(drinkImg, {
                        rotationY: 0,
                        rotationX: 0,
                        rotationZ: 0,
                    });

                    const nextDelay = gsap.utils.random(5000, 10000);
                    setTimeout(spin, nextDelay);
                },
            });
        }

        spin();
    }

    const tl = gsap.timeline();

    tl.from(".subtitle", {
        y: 30,
        opacity: 0,
        duration: 0.8,
    })
        .from(
            ".header-right h1",
            {
                y: 40,
                opacity: 0,
                duration: 0.7,
            },
            "-=0.3",
        )
        .from(
            ".header-right p",
            {
                y: 30,
                opacity: 0,
                duration: 0.7,
            },
            "-=0.4",
        );

    gsap.from(".logo", {
        y: -40,
        opacity: 0,
        duration: 0.7,
        ease: "power1.out",
    });

     gsap.from("nav .header-link", {
        y: -40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: "power1.out",
    });

    // ANIMACIONES Y FUNCIONES DEL SECTION DEL MENU

    // SCRIPT DEL SECTION MENU

    let imgRefProduct = "assets/img_ref.webp"

    const allMenuItemsData = {
        bobas: [
            {
                id: "blueberry",
                name: "BlueBerry",
                price: 12,
                image: imgRefProduct,
            },
            {
                id: "ponche-de-frutas",
                name: "Ponche de Frutas",
                price: 12,
                image: imgRefProduct,
            },
            {
                id: "mandarina",
                name: "Mandarina",
                price: 15,
                image: imgRefProduct,
            },
            {
                id: "pina-colada",
                name: "Piña Colada",
                price: 20,
                image: imgRefProduct,
            },
            {
                id: "mango-con-chamoy",
                name: "Mango con Chamoy",
                price: 15,
                image: imgRefProduct,
            },
            {
                id: "mojito-mix",
                name: "Mojito Mix",
                price: 20,
                image: imgRefProduct,
            },
            {
                id: "chicle",
                name: "Chicle",
                price: 15,
                image: imgRefProduct,
            },
        ],
        cafés: [
            // Nueva categoría de cafés
            {
                id: "americano",
                name: "Americano",
                price: 5,
                image: imgRefProduct,
            },
            {
                id: "latte",
                name: "Latte",
                price: 8,
                image: imgRefProduct,
            },
            {
                id: "mocha",
                name: "Mocha",
                price: 13,
                image: imgRefProduct,
            },
            {
                id: "chocolate",
                name: "Chocolate Caliente",
                price: 10,
                image: imgRefProduct,
            },
            {
                id: "cafe",
                name: "Café Frappé",
                price: 12,
                image: imgRefProduct,
            },
            {
                id: "cafeboba",
                name: "Café Frappé + Boba",
                price: 15,
                image: imgRefProduct,
            },
            {
                id: "cafebatida",
                name: "Café Frappé + Batida",
                price: 15,
                image: imgRefProduct,
            },
        ],
    };

    const menuGrid = document.getElementById("menuGrid");
    const categoryLinks = document.querySelectorAll(".categories a");

    function createMenuItemHTML(item) {
        return `
            <div class="menu-item" data-item-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" />
                <h3>${item.name}</h3>
                <span class="price">Q${item.price.toFixed(2)}</span>
            </div>
        `;
    }

    let initialAnimationPlayed = false;

    // Función para renderizar los ítems del menú de una categoría específica
    function renderMenu(categoryName, animateChange = true) {
        // Obtenemos el array de ítems para la categoría dada
        const itemsToRender = allMenuItemsData[categoryName];

        // Verificamos si la categoría existe en nuestros datos
        if (!itemsToRender) {
            console.error(`Categoría "${categoryName}" no encontrada.`);
            menuGrid.innerHTML =
                "<h2>No hay productos disponibles para esta categoría.</h2>";

            if (!initialAnimationPlayed) {
                initMenuAnimation();
                initialAnimationPlayed = true;
            }
            return;
        }

        if (animateChange && menuGrid.children.length > 0) {
            gsap.to(Array.from(menuGrid.children), {
                opacity: 0,
                y: -20, // Se mueven ligeramente hacia arriba
                stagger: 0.05, // Desaparición escalonada
                duration: 0.2, // Rápida desaparición
                ease: "power1.in",
                onComplete: () => {
                    // Cuando la animación de salida termina, actualizamos el HTML
                    menuGrid.innerHTML = itemsToRender
                        .map(createMenuItemHTML)
                        .join("");

                    // ANIMACIÓN DE ENTRADA: nuevos ítems aparecen
                    gsap.from(Array.from(menuGrid.children), {
                        opacity: 0,
                        y: 20, // Vienen ligeramente desde abajo
                        stagger: 0.08, // Aparición escalonada
                        duration: 0.3, // Animación de entrada
                        ease: "power1.out",
                        delay: 0.1, // Un pequeño retraso para que se note la transición
                    });
                },
            });
        } else {
            menuGrid.innerHTML = itemsToRender.map(createMenuItemHTML).join("");

            if (!initialAnimationPlayed) {
                initMenuAnimation();
                initialAnimationPlayed = true;
            }
        }
    }

    const initialCategoryLink = document.querySelector(
        ".categories li.active a",
    );
    const initialCategoryName = initialCategoryLink
        ? initialCategoryLink.textContent.trim().toLowerCase()
        : "bobas";
    renderMenu(initialCategoryName, false);

    categoryLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            categoryLinks.forEach((l) =>
                l.parentElement.classList.remove("active"),
            );
            this.parentElement.classList.add("active");

            // Obtenemos el nombre de la categoría del texto del enlace clickeado
            const clickedCategoryName = this.textContent.trim().toLowerCase();

            // Renderizamos el menú con los ítems de la categoría seleccionada
            renderMenu(clickedCategoryName);
        });
    });

    function initMenuAnimation() {
        if (!isMobile) {
            const menuTL = gsap.timeline({
                scrollTrigger: {
                    trigger: ".container-menu",
                    start: "top 60%",
                    // markers: true,
                },
            });

            menuTL
                .from(".menu-header", { y: 40, opacity: 0, duration: 0.6 })
                .from(
                    ".menu-item",
                    {
                        y: 80,
                        opacity: 0,
                        scale: 0.9,
                        duration: 0.6,
                        stagger: 0.15,
                        ease: "power2.out",
                    },
                    "-=0.2",
                );
        }
    }

    // ANIMACIONES Y FUNCIONES DEL SECTION VISUAL

    if (!isMobile) {
        const drinkSection = gsap.timeline({
            scrollTrigger: {
                trigger: ".container-drink",
                start: "top 80%",
                toggleActions: "play none none none",
            },
        });

        drinkSection
            .from(".container-drink", {
                opacity: 0,
                y: 80,
                duration: 0.8,
                ease: "power2.out",
            })

            .from(
                ".area",
                {
                    opacity: 0,
                    scale: 0.5,
                    y: 50,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "back.out(1.7)",
                },
                "-=0.4",
            );
    }

    fruitWrappers.forEach((w, i) => {
        w.style.setProperty("--flyX", directions[i].x + "px");
        w.style.setProperty("--flyY", directions[i].y + "px");
    });

    window.addEventListener("resize", () => {
        rect = parallax.getBoundingClientRect();
    });

    const depths = [0.15, 0.3, 0.45];

    let state = {
        mouseX: 0,
        mouseY: 0,
        tiltX: 0,
        tiltY: 0,
        scrollY: 0,
    };

    function updateParallax() {
        fruitWrappers.forEach((wrapper, i) => {
            const x = state.mouseX * depths[i] + state.tiltX * depths[i];

            const y =
                state.mouseY * depths[i] +
                state.tiltY * depths[i] +
                state.scrollY * depths[i];

            wrapper.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    parallax.addEventListener("mousemove", (e) => {
        const rect = parallax.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const moveX = (x - rect.width / 2) / 15;
        const moveY = (y - rect.height / 2) / 15;

        parallax.style.setProperty("--moveX", moveX + "px");
        parallax.style.setProperty("--moveY", moveY + "px");

        // 👉 Guardar estado del mouse
        state.mouseX = moveX;
        state.mouseY = moveY;

        // 👉 Aplicar parallax combinado
        updateParallax();
    });

    parallax.addEventListener("mouseleave", () => {
        parallax.style.setProperty("--moveX", "0px");
        parallax.style.setProperty("--moveY", "0px");

        state.mouseX = 0;
        state.mouseY = 0;
        updateParallax();
    });

    // 📱 PARALLAX POR INCLINACIÓN
    if (isMobile && window.DeviceOrientationEvent) {
        function enableTiltParallax() {
            window.addEventListener("deviceorientation", (e) => {
                const tiltX = e.gamma; // izquierda/derecha (-90 a 90)
                const tiltY = e.beta; // adelante/atrás (-180 a 180)

                state.tiltX = tiltX / 10;
                state.tiltY = tiltY / 20;

                updateParallax();
            });
        }

        // iOS necesita permiso
        if (typeof DeviceOrientationEvent.requestPermission === "function") {
            document.body.addEventListener(
                "click",
                () => {
                    DeviceOrientationEvent.requestPermission()
                        .then((permission) => {
                            if (permission === "granted") enableTiltParallax();
                        })
                        .catch(console.error);
                },
                { once: true },
            );
        } else {
            enableTiltParallax();
        }
    }

    if (isMobile) {
        // 🌀 PARALLAX POR SCROLL (fallback universal)
        window.addEventListener("scroll", () => {
            const scrollY = window.scrollY;

            fruitWrappers.forEach((wrapper, i) => {
                const speed = depths[i] * 10;
                wrapper.style.transform = `translateY(${scrollY * speed * -0.01}px)`;
            });
        });
    }

    function changeFruits(src) {
        fruits.forEach((fruit) => (fruit.src = src));
    }

    flavors.forEach((flavor) => {
        flavor.addEventListener("click", () => {
            function updateCircles(color1, color2) {
                gsap.to(document.documentElement, {
                    "--circle-color-1": color1,
                    "--circle-color-2": color2,
                    duration: 0.8,
                    ease: "power2.out",
                });
            }

            activeFlavor?.classList.remove("active");
            flavor.classList.add("active");
            activeFlavor = flavor;

            // 🎨 cambiar colores del fondo
            updateCircles(flavor.dataset.color1, flavor.dataset.color2);

            // 🥭 frutas salen volando
            fruits.forEach((f) => {
                f.classList.remove("fly-in");
                f.classList.add("fly-out");
            });

            mainDrink.classList.add("changing");

            setTimeout(() => {
                // cambiar imágenes
                mainDrink.src = flavor.dataset.img;
                changeFruits(flavor.dataset.fruit);

                // 🥭 frutas entran
                fruits.forEach((f) => {
                    f.classList.remove("fly-out");
                    void f.offsetWidth;
                    f.classList.add("fly-in");
                });

                mainDrink.classList.replace("changing", "show");

                setTimeout(() => {
                    mainDrink.classList.remove("show");
                }, 300);
            }, 500);
        });
    });

    // ANIMACION DE EFECTO DE PARTICULAS

    if (!isMobile) {
        // SCRIPT DE LAS PARTICULAS DEL EN MOVIMIENTO DE FONDO
        particlesJS("particles-js", {
            particles: {
                number: {
                    value: 25,
                    density: { enable: true, value_area: 800 },
                },
                color: { value: "#ffffff" },
                shape: {
                    type: "circle",
                    stroke: { width: 0, color: "#000000" },
                    polygon: { nb_sides: 5 },
                    image: { src: "img/github.svg", width: 100, height: 100 },
                },
                opacity: {
                    value: 0.5,
                    random: false,
                    anim: {
                        enable: false,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false,
                    },
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 40,
                        size_min: 0.1,
                        sync: false,
                    },
                },
                line_linked: {
                    enable: false,
                    distance: 150,
                    color: "#ffffff",
                    opacity: 0.4,
                    width: 1,
                },
                move: {
                    enable: true,
                    speed: 6,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: { enable: false, rotateX: 600, rotateY: 1200 },
                },
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: false, mode: "repulse" },
                    onclick: { enable: false, mode: "push" },
                    resize: true,
                },
                modes: {
                    grab: { distance: 400, line_linked: { opacity: 1 } },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3,
                    },
                    repulse: { distance: 200, duration: 0.4 },
                    push: { particles_nb: 4 },
                    remove: { particles_nb: 2 },
                },
            },
            retina_detect: true,
        });

        var count_particles, stats, update;
        count_particles = document.querySelector(".js-count-particles");
        update = function () {
            if (
                window.pJSDom[0].pJS.particles &&
                window.pJSDom[0].pJS.particles.array
            )
                requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
    }
});
