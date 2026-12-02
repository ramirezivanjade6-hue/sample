
document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");
    const toTop = document.getElementById("toTop");

    const typedRole = document.getElementById("typedRole");

    const imageModal = document.getElementById("imageModal");
    const profilePhoto = document.getElementById("profilePhoto");
    const modalClose = document.getElementById("modalClose");

    const copyEmail = document.getElementById("copyEmail");
    const copyStatus = document.getElementById("copyStatus");
    const emailLabel = document.getElementById("emailLabel");

    // FOOTER YEAR

    document.getElementById("year").textContent =
        new Date().getFullYear();


    // MOBILE NAVIGATION

    function closeMenu() {

        navLinks.classList.remove("open");

        menuToggle.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navItems.forEach((item) => {

        item.addEventListener("click", closeMenu);

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 800) {

            closeMenu();

        }

    });


    // TYPING ANIMATION

    const roles = [
        "BSIT Student",
        "Future IT Professional",
        "Web Design Learner",
        "Creative Problem Solver"
    ];

    let roleIndex = 0;

    let characterIndex = roles[0].length;

    let deleting = true;

    function typeRole() {

        if (!typedRole) return;

        const current = roles[roleIndex];

        if (deleting) {

            characterIndex--;

            typedRole.textContent =
                current.substring(0, characterIndex);

            if (characterIndex <= 0) {

                deleting = false;

                roleIndex = (roleIndex + 1) % roles.length;

            }

            setTimeout(typeRole, 55);

        } else {

            const nextRole = roles[roleIndex];

            characterIndex++;

            typedRole.textContent =
                nextRole.substring(0, characterIndex);

            if (characterIndex >= nextRole.length) {

                deleting = true;

                setTimeout(typeRole, 1500);

            } else {

                setTimeout(typeRole, 85);

            }

        }

    }

    setTimeout(typeRole, 1800);


    // SCROLL REVEAL ANIMATION

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach((element) => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach((element) => {

            element.classList.add("is-visible");

        });

    }


    // ACTIVE NAVIGATION LINK

    const sections =
        document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        navItems.forEach((link) => {

                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") ===
                                `#${entry.target.id}`
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach((section) => {

            sectionObserver.observe(section);

        });

    }


    // BACK TO TOP BUTTON

    function handleScroll() {

        if (window.scrollY > 500) {

            toTop.classList.add("visible");

        } else {

            toTop.classList.remove("visible");

        }

    }

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    toTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // PROFILE IMAGE POPUP

    function openImageModal() {

        imageModal.classList.add("open");

        imageModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        modalClose.focus();

    }

    function closeImageModal() {

        imageModal.classList.remove("open");

        imageModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }

    profilePhoto.addEventListener("click", openImageModal);

    modalClose.addEventListener("click", closeImageModal);

    imageModal.addEventListener("click", (event) => {

        if (event.target === imageModal) {

            closeImageModal();

        }

    });

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            imageModal.classList.contains("open")
        ) {

            closeImageModal();

        }

    });


    // EMAIL COPY BUTTON

    const emailAddress = copyEmail.dataset.email;

    if (
        emailAddress &&
        emailAddress !== "YOUR_EMAIL@example.com"
    ) {

        emailLabel.textContent = emailAddress;

    }

    copyEmail.addEventListener("click", async () => {

        if (
            !emailAddress ||
            emailAddress === "YOUR_EMAIL@example.com"
        ) {

            copyStatus.textContent =
                "Please add your email address in index.html first.";

            return;

        }

        try {

            await navigator.clipboard.writeText(emailAddress);

            copyStatus.textContent = "Email address copied!";

        } catch (error) {

            copyStatus.textContent =
                `Your email: ${emailAddress}`;

        }

    });


    // PROFILE IMAGE FALLBACK

    profilePhoto.addEventListener("error", () => {

        profilePhoto.alt =
            "Add your own photo as images/profile.jpg";

        profilePhoto.style.objectFit = "contain";

        profilePhoto.style.padding = "25px";

        profilePhoto.src =
            "data:image/svg+xml;charset=UTF-8," +
            encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#211638"/><circle cx="200" cy="170" r="72" fill="#9b72d8"/><path d="M65 440c12-105 69-155 135-155s123 50 135 155" fill="#9b72d8"/><text x="200" y="480" text-anchor="middle" fill="#eee0ff" font-family="Arial" font-size="16">ADD YOUR PHOTO</text></svg>'
            );

    });

});
