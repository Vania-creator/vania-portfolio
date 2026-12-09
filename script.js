// ==========================================
// VANIA LIMA — CREATIVE & TECH PORTFOLIO
// ==========================================

let currentLanguage = "es";
let currentFilter = "all";
let currentImage = 0;


// ==========================================
// CAPTURAS DE ACADEMIA MONCAYO
// ==========================================

const moncayoImages = [

    {
        file: "dashboard.png",
        title: {
            es: "Panel principal — Dashboard",
            en: "Main Dashboard"
        }
    },

    {
        file: "alumnos.png",
        title: {
            es: "Gestión de alumnos",
            en: "Student Management"
        }
    },

    {
        file: "maestros.png",
        title: {
            es: "Gestión de maestros",
            en: "Teacher Management"
        }
    },

    {
        file: "calendario.png",
        title: {
            es: "Calendario y horarios",
            en: "Calendar and Scheduling"
        }
    },

    {
        file: "finanzas.png",
        title: {
            es: "Administración financiera",
            en: "Financial Management"
        }
    },

    {
        file: "almacen.png",
        title: {
            es: "Gestión de almacén",
            en: "Inventory Management"
        }
    }

];


// ==========================================
// PROYECTOS DEL PORTAFOLIO
// ==========================================

const projects = [

    // CONSTRUTODO — BIENVENIDO DICIEMBRE

    {
        category: "marketing",

        title: {
            es: "Construtodo — Bienvenido diciembre",
            en: "Construtodo — Welcome December"
        },

        description: {
            es: "Producción audiovisual para una campaña navideña, integrando narrativa visual, edición creativa asistida por inteligencia artificial y comunicación de marca.",

            en: "Audiovisual production for a Christmas campaign, integrating visual storytelling, AI-assisted creative editing and brand communication."
        },

        video: "Construtodo_Bienvenido_Diciembre_2026.mp4",

        tags: [
            "Claude AI",
            "AI-Assisted Editing",
            "Christmas Campaign",
            "Storytelling"
        ]
    },


    // CONSTRUTODO — BUEN FIN

    {
        category: "marketing",

        title: {
            es: "Construtodo — Buen Fin 2026",
            en: "Construtodo — Buen Fin 2026"
        },

        description: {
            es: "Campaña audiovisual promocional orientada a comunicar ofertas comerciales, fortalecer la presencia digital de la marca y atraer clientes.",

            en: "Promotional audiovisual campaign designed to communicate commercial offers, strengthen digital brand presence and attract customers."
        },

        video: "Construtodo_BuenFin_v1.mp4",

        tags: [
            "Advertising",
            "Digital Marketing",
            "Video Editing"
        ]
    },


    // CONSTRUTODO — CRÉDITO FINAXTLAN

    {
        category: "marketing",

        title: {
            es: "Construtodo — Crédito Finaxtlan",
            en: "Construtodo — Finaxtlan Financing"
        },

        description: {
            es: "Video publicitario de formato breve para comunicar alternativas de financiamiento y facilitar la comprensión del servicio.",

            en: "Short-form advertising video presenting financing alternatives and simplifying service communication."
        },

        video: "Construtodo_Credito_Finaxtlan_40s.mp4",

        tags: [
            "Advertising",
            "Financial Marketing",
            "Short Form"
        ]
    },


    // CONSTRUTODO — CRÉDITO CON VOZ

    {
        category: "video",

        title: {
            es: "Construtodo — Crédito Finaxtlan con voz",
            en: "Construtodo — Finaxtlan Financing Voiceover"
        },

        description: {
            es: "Edición audiovisual con narración, recursos visuales y herramientas de inteligencia artificial para presentar opciones de crédito.",

            en: "Audiovisual editing featuring voiceover, visual resources and artificial intelligence tools to present financing options."
        },

        video: "Construtodo_Credito_Finaxtlan_CON_VOZ.mp4",

        tags: [
            "Voiceover",
            "AI-Assisted Editing",
            "Post-production"
        ]
    },


    // CONSTRUTODO — CRÉDITO VIVIENDA

    {
        category: "marketing",

        title: {
            es: "Construtodo — Crédito para vivienda",
            en: "Construtodo — Housing Financing"
        },

        description: {
            es: "Contenido promocional enfocado en comunicar alternativas de financiamiento para proyectos de construcción y mejoramiento de vivienda.",

            en: "Promotional content focused on communicating financing alternatives for construction and home improvement projects."
        },

        video: "Construtodo_Finaxtlan_Credito_Vivienda.mp4",

        tags: [
            "Marketing",
            "Advertising",
            "Visual Communication"
        ]
    },


    // CONSTRUTODO — PISOS NAVIDEÑOS

    {
        category: "marketing",

        title: {
            es: "Construtodo — Pisos navideños",
            en: "Construtodo — Christmas Flooring Campaign"
        },

        description: {
            es: "Campaña audiovisual de temporada para la promoción de productos, integrando narración, creatividad y comunicación comercial.",

            en: "Seasonal audiovisual campaign for product promotion, integrating voiceover, creativity and commercial communication."
        },

        video: "NAVIDAD_PISOS_voces.mp4",

        alternativeVideo: "NAVIDAD_PISOS_voces.mp",

        tags: [
            "Product Advertising",
            "Christmas Campaign",
            "Voiceover"
        ]
    },


    // HUGO VILLAGRÁN — PRODUCCIÓN AUDIOVISUAL

    {
        category: "video",

        title: {
            es: "Hugo Villagrán — Producción audiovisual",
            en: "Hugo Villagran — Audiovisual Production"
        },

        description: {
            es: "Proyecto de edición audiovisual de formato completo, enfocado en la construcción de una narrativa visual y la presentación del mensaje.",

            en: "Full-length audiovisual editing project focused on building a visual narrative and presenting a message."
        },

        video: "Hugo Villagran completo.mp4",

        tags: [
            "Video Editing",
            "Storytelling",
            "Post-production"
        ]
    },


    // HUGO VILLAGRÁN — FORMATO BREVE

    {
        category: "comunicacion",

        title: {
            es: "Hugo Villagrán — Formato breve",
            en: "Hugo Villagran — Short Form"
        },

        description: {
            es: "Edición audiovisual de 40 segundos orientada a transmitir un mensaje de manera breve, clara y visualmente atractiva.",

            en: "A 40-second audiovisual edit designed to communicate a concise, clear and visually engaging message."
        },

        video: "Hugo_Villagran_40s.mp4",

        tags: [
            "Short Form",
            "Communication",
            "Video Editing"
        ]
    },


    // HUGO VILLAGRÁN — CONVERSACIÓN

    {
        category: "entrevista",

        title: {
            es: "Hugo Villagrán — Conversación",
            en: "Hugo Villagran — Conversation"
        },

        description: {
            es: "Edición de contenido audiovisual en formato conversacional, enfocada en la claridad narrativa y la comunicación del mensaje.",

            en: "Audiovisual content editing in a conversational format, focused on narrative clarity and message communication."
        },

        video: "Hugo_Villagran_Conversacion.mp4",

        tags: [
            "Conversation",
            "Storytelling",
            "Post-production"
        ]
    },


    // HUGO VILLAGRÁN — HECHOS E IMPACTO

    {
        category: "comunicacion",

        title: {
            es: "Hugo Villagrán — Hechos e impacto",
            en: "Hugo Villagran — Actions and Impact"
        },

        description: {
            es: "Proyecto audiovisual enfocado en la comunicación de acciones e impacto mediante recursos visuales y edición creativa.",

            en: "Audiovisual project focused on communicating actions and impact through visual resources and creative editing."
        },

        video: "Hugo_Villagran_Hechos_Impacto.mp4",

        tags: [
            "Communication",
            "Visual Storytelling",
            "Video Editing"
        ]
    },


    // HUGO VILLAGRÁN — TESTIMONIO

    {
        category: "entrevista",

        title: {
            es: "Hugo Villagrán — Testimonio de Jerónimo",
            en: "Hugo Villagran — Jeronimo's Testimonial"
        },

        description: {
            es: "Edición audiovisual en formato testimonial, centrada en la presentación de una experiencia personal.",

            en: "Testimonial video editing focused on presenting a personal experience."
        },

        video: "Hugo_Villagran_Testimonio_Jeronimo.mp4",

        tags: [
            "Testimonial",
            "Interview",
            "Storytelling"
        ]
    },


    // HUGO VILLAGRÁN — MONTAJE FOTOGRÁFICO

    {
        category: "video",

        title: {
            es: "Cada día somos más — Montaje fotográfico",
            en: "Growing Every Day — Photo Montage"
        },

        description: {
            es: "Montaje audiovisual compuesto por 155 fotografías, integradas en una secuencia visual mediante edición creativa.",

            en: "Audiovisual montage featuring 155 photographs integrated into a visual sequence through creative editing."
        },

        video: "HV_Cada_Dia_Somos_Mas_Completo_155fotos.mp4",

        tags: [
            "Photo Montage",
            "Creative Editing",
            "Visual Storytelling"
        ]
    },


    // ==========================================
    // ACADEMIA DE MÚSICA MONCAYO
    // ==========================================

    {
        category: "software",

        title: {
            es: "Academia de Música Moncayo",
            en: "Moncayo Music Academy"
        },

        description: {
            es: "Proyecto académico desarrollado en equipo como parte de la Ingeniería en Desarrollo de Software del CETI Colomos. Sistema integral para la administración de academias de música, con una plataforma web, aplicación móvil, inteligencia artificial para la detección de notas musicales y gamificación. La plataforma permite gestionar alumnos, maestros, horarios, pagos, finanzas y almacén.",

            en: "Academic team project developed as part of the Software Development Engineering program at CETI Colomos. A comprehensive management system for music academies featuring a web platform, mobile application, AI-powered musical note detection and gamification. The platform manages students, teachers, schedules, payments, finances and inventory."
        },

        role: {
            es: "Participación en el desarrollo de un sistema de gestión para academias de música, integrando soluciones tecnológicas y herramientas de administración.",

            en: "Contribution to the development of a music academy management system, integrating technological solutions and administrative tools."
        },

        video: null,

        images: moncayoImages,

        website: "https://moncayo-sistem.web.app",

        github: "https://github.com/AcademiaMoncayo/Moncayo-Web",

        tags: [
            "UI / UX",
            "Web Development",
            "Firebase",
            "Database",
            "Kotlin",
            "Python",
            "Artificial Intelligence",
            "Gamification"
        ]
    }

];


// ==========================================
// ELEMENTOS DEL HTML
// ==========================================

const projectsGrid =
    document.getElementById("projects-grid");

const languageBtn =
    document.getElementById("language-btn");

const filterButtons =
    document.querySelectorAll(".filter");

const navigationLinks =
    document.querySelectorAll("nav a");

const sections =
    document.querySelectorAll("main > section");


// ==========================================
// CATEGORÍAS BILINGÜES
// ==========================================

const categoryNames = {

    video: {
        es: "Edición de video",
        en: "Video Editing"
    },

    marketing: {
        es: "Marketing digital",
        en: "Digital Marketing"
    },

    comunicacion: {
        es: "Comunicación",
        en: "Communication"
    },

    entrevista: {
        es: "Entrevistas",
        en: "Interviews"
    },

    software: {
        es: "Desarrollo de software",
        en: "Software Development"
    }

};


// ==========================================
// TRADUCCIONES GENERALES
// ==========================================

const translations = {

    es: {

        unavailable: "Video no disponible",

        empty: "Próximamente nuevos proyectos.",

        previous: "Imagen anterior",

        next: "Imagen siguiente",

        expand: "Ampliar imagen",

        close: "Cerrar imagen",

        role: "Mi participación",

        website: "Visitar plataforma ↗",

        github: "Ver código en GitHub ↗",

        screenshot: "Captura",

        imageUnavailable: "Imagen no disponible"

    },

    en: {

        unavailable: "Video unavailable",

        empty: "New projects coming soon.",

        previous: "Previous image",

        next: "Next image",

        expand: "Expand image",

        close: "Close image",

        role: "My contribution",

        website: "Visit platform ↗",

        github: "View code on GitHub ↗",

        screenshot: "Screenshot",

        imageUnavailable: "Image unavailable"

    }

};


function t(key) {

    return translations[currentLanguage][key];

}


// ==========================================
// RUTAS DE ARCHIVOS
// ==========================================

function getVideoPath(filename) {

    return "./videos/" + encodeURIComponent(filename);

}


function getImagePath(filename) {

    return "./images/moncayo/" + encodeURIComponent(filename);

}


// ==========================================
// NAVEGACIÓN ENTRE PÁGINAS
// ==========================================

const validPages = [

    "inicio",
    "proyectos",
    "sobre-mi",
    "contacto"

];


function pauseAllVideos() {

    document.querySelectorAll("video").forEach(video => {

        video.pause();

    });

}


function showPage(pageName) {

    if (!validPages.includes(pageName)) {

        pageName = "inicio";

    }

    pauseAllVideos();

    closeImageModal();


    // Mostrar solamente la sección seleccionada

    sections.forEach(section => {

        section.hidden = section.id !== pageName;

    });


    // Actualizar menú activo

    navigationLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === `#${pageName}`;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "page");

        } else {

            link.removeAttribute("aria-current");

        }

    });


    // Mostrar proyectos

    if (pageName === "proyectos") {

        currentFilter = "all";

        currentImage = 0;

        updateActiveFilter();

        renderProjects();

    }


    // Regresar a la parte superior

    requestAnimationFrame(() => {

        window.scrollTo({

            top: 0,

            left: 0,

            behavior: "instant"

        });

    });

}


function handleNavigation() {

    const pageName =
        window.location.hash.substring(1) || "inicio";

    showPage(pageName);

}


window.addEventListener(

    "hashchange",

    handleNavigation

);


// ==========================================
// CONFIGURACIÓN DE LOS VIDEOS
// ==========================================

function setupVideos(container) {

    const videos =
        container.querySelectorAll("video");


    videos.forEach(video => {

        const frame =
            video.closest(".video-frame");

        if (!frame) return;

        let alternativeTried = false;


        // Detectar videos verticales y horizontales

        video.addEventListener("loadedmetadata", () => {

            frame.classList.remove("missing");

            const isVertical =
                video.videoHeight > video.videoWidth;

            frame.classList.toggle(

                "vertical",

                isVertical

            );

        });


        // Manejo de errores

        video.addEventListener("error", () => {

            const alternative =
                video.dataset.alternative;


            if (alternative && !alternativeTried) {

                alternativeTried = true;

                video.src = getVideoPath(alternative);

                video.load();

                return;

            }


            frame.classList.add("missing");

            console.error(

                "No se pudo cargar el video:",

                video.src

            );

        });


        // Cargar únicamente información inicial

        video.preload = "metadata";

        video.src =
            getVideoPath(video.dataset.filename);

        video.load();

    });

}


// ==========================================
// CREAR REPRODUCTOR DE VIDEO
// ==========================================

function createVideoMedia(project) {

    return `

        <div class="project-media video-frame">

            <video

                controls

                playsinline

                preload="none"

                data-filename="${project.video}"

                data-alternative="${project.alternativeVideo || ""}"

                aria-label="${project.title[currentLanguage]}"

            ></video>


            <div class="video-placeholder">

                <span class="play-symbol">

                    ▷

                </span>

                <p>

                    VANIA LIMA / PORTFOLIO

                </p>

                <small>

                    ${t("unavailable")}

                </small>

            </div>

        </div>

    `;

}


// ==========================================
// CREAR GALERÍA DE ACADEMIA MONCAYO
// ==========================================

function createSoftwareGallery(project) {

    const image =
        project.images[currentImage];

    const total =
        project.images.length;


    return `

        <div class="software-gallery">

            <div class="gallery-main">


                <!-- IMAGEN PRINCIPAL -->

                <button

                    type="button"

                    class="gallery-image-button"

                    data-gallery-action="expand"

                    aria-label="${t("expand")}"

                >

                    <img

                        class="gallery-image"

                        id="moncayo-main-image"

                        src="${getImagePath(image.file)}"

                        alt="${image.title[currentLanguage]}"

                    >

                </button>


                <!-- FLECHA ANTERIOR -->

                <button

                    type="button"

                    class="gallery-arrow gallery-prev"

                    data-gallery-action="previous"

                    aria-label="${t("previous")}"

                >

                    &#10094;

                </button>


                <!-- FLECHA SIGUIENTE -->

                <button

                    type="button"

                    class="gallery-arrow gallery-next"

                    data-gallery-action="next"

                    aria-label="${t("next")}"

                >

                    &#10095;

                </button>


                <!-- AMPLIAR IMAGEN -->

                <button

                    type="button"

                    class="gallery-expand"

                    data-gallery-action="expand"

                    aria-label="${t("expand")}"

                    title="${t("expand")}"

                >

                    ⤢

                </button>

            </div>


            <!-- TÍTULO Y CONTADOR -->

            <div class="gallery-caption">

                <span id="gallery-title" aria-live="polite">

                    ${image.title[currentLanguage]}

                </span>

                <span

                    id="gallery-counter"

                    class="gallery-counter"

                >

                    ${String(currentImage + 1).padStart(2, "0")}

                    /

                    ${String(total).padStart(2, "0")}

                </span>

            </div>


            <!-- INDICADORES -->

            <div class="gallery-dots">

                ${project.images.map((item, index) => `

                    <button

                        type="button"

                        class="gallery-dot ${index === currentImage ? "active" : ""}"

                        data-gallery-index="${index}"

                        aria-label="${item.title[currentLanguage]}"

                        aria-pressed="${index === currentImage}"

                    ></button>

                `).join("")}

            </div>


            <!-- MINIATURAS -->

            <div class="gallery-thumbnails">

                ${project.images.map((item, index) => `

                    <button

                        type="button"

                        class="gallery-thumbnail ${index === currentImage ? "active" : ""}"

                        data-gallery-index="${index}"

                        aria-label="${item.title[currentLanguage]}"

                        aria-pressed="${index === currentImage}"

                        title="${item.title[currentLanguage]}"

                    >

                        <img

                            src="${getImagePath(item.file)}"

                            alt="${item.title[currentLanguage]}"

                            loading="lazy"

                        >

                    </button>

                `).join("")}

            </div>

        </div>

    `;

}


// ==========================================
// ACTUALIZAR IMAGEN DE LA GALERÍA
// ==========================================

function updateGallery() {

    const image =
        moncayoImages[currentImage];

    const mainImage =
        document.getElementById("moncayo-main-image");

    const galleryTitle =
        document.getElementById("gallery-title");

    const galleryCounter =
        document.getElementById("gallery-counter");


    if (!mainImage) return;


    // Actualizar imagen principal

    mainImage.src = getImagePath(image.file);

    mainImage.alt = image.title[currentLanguage];


    // Actualizar título

    if (galleryTitle) {

        galleryTitle.textContent =
            image.title[currentLanguage];

    }


    // Actualizar contador

    if (galleryCounter) {

        galleryCounter.textContent =

            `${String(currentImage + 1).padStart(2, "0")} / ${String(moncayoImages.length).padStart(2, "0")}`;

    }


    // Actualizar miniaturas e indicadores

    document.querySelectorAll("[data-gallery-index]")

        .forEach(button => {

            const isActive =

                Number(button.dataset.galleryIndex)

                === currentImage;


            button.classList.toggle(

                "active",

                isActive

            );


            button.setAttribute(

                "aria-pressed",

                String(isActive)

            );

        });

}


// ==========================================
// CAMBIAR IMAGEN
// ==========================================

function changeImage(direction) {

    const total = moncayoImages.length;

    currentImage =

        (currentImage + direction + total) % total;

    updateGallery();

    updateModalImage();

}


function selectImage(index) {

    if (

        !Number.isInteger(index) ||

        index < 0 ||

        index >= moncayoImages.length

    ) {

        return;

    }

    currentImage = index;

    updateGallery();

    updateModalImage();

}


// ==========================================
// EVENTOS DE LA GALERÍA
// ==========================================

projectsGrid.addEventListener("click", event => {

    const actionButton =

        event.target.closest("[data-gallery-action]");

    const indexButton =

        event.target.closest("[data-gallery-index]");


    if (actionButton) {

        const action =

            actionButton.dataset.galleryAction;


        if (action === "previous") {

            changeImage(-1);

        }


        if (action === "next") {

            changeImage(1);

        }


        if (action === "expand") {

            openImageModal();

        }

    }


    if (indexButton) {

        const index =

            Number(indexButton.dataset.galleryIndex);

        selectImage(index);

    }

});


// ==========================================
// VISOR DE IMÁGENES AMPLIADAS
// ==========================================

const imageModal = document.createElement("dialog");

imageModal.className = "image-modal";

imageModal.id = "image-modal";

imageModal.setAttribute(

    "aria-labelledby",

    "modal-caption"

);


imageModal.innerHTML = `

    <button

        type="button"

        class="modal-close"

        id="modal-close"

        aria-label="Cerrar imagen"

    >

        &times;

    </button>


    <div class="modal-content">

        <img

            class="modal-image"

            id="modal-image"

            alt=""

        >


        <p

            class="modal-caption"

            id="modal-caption"

            aria-live="polite"

        ></p>

    </div>


    <button

        type="button"

        class="gallery-arrow gallery-prev"

        id="modal-prev"

        aria-label="Imagen anterior"

    >

        &#10094;

    </button>


    <button

        type="button"

        class="gallery-arrow gallery-next"

        id="modal-next"

        aria-label="Imagen siguiente"

    >

        &#10095;

    </button>

`;


document.body.appendChild(imageModal);


const modalImage =
    document.getElementById("modal-image");

const modalCaption =
    document.getElementById("modal-caption");

const modalClose =
    document.getElementById("modal-close");

const modalPrev =
    document.getElementById("modal-prev");

const modalNext =
    document.getElementById("modal-next");


// ==========================================
// ABRIR IMAGEN AMPLIADA
// ==========================================

function openImageModal() {

    pauseAllVideos();

    updateModalImage();

    modalClose.setAttribute(

        "aria-label",

        t("close")

    );

    modalPrev.setAttribute(

        "aria-label",

        t("previous")

    );

    modalNext.setAttribute(

        "aria-label",

        t("next")

    );


    if (!imageModal.open) {

        imageModal.showModal();

        document.body.classList.add("modal-open");

    }

}


// ==========================================
// ACTUALIZAR IMAGEN AMPLIADA
// ==========================================

function updateModalImage() {

    const image =
        moncayoImages[currentImage];


    modalImage.src =

        getImagePath(image.file);


    modalImage.alt =

        image.title[currentLanguage];


    modalCaption.textContent =

        `${image.title[currentLanguage]} — ${currentImage + 1} / ${moncayoImages.length}`;

}


// ==========================================
// CERRAR IMAGEN AMPLIADA
// ==========================================

function closeImageModal() {

    if (imageModal.open) {

        imageModal.close();

    }

    document.body.classList.remove("modal-open");

}


modalClose.addEventListener(

    "click",

    closeImageModal

);


modalPrev.addEventListener("click", () => {

    changeImage(-1);

});


modalNext.addEventListener("click", () => {

    changeImage(1);

});


// Cerrar al hacer clic fuera de la imagen

imageModal.addEventListener("click", event => {

    if (event.target === imageModal) {

        closeImageModal();

    }

});


// Restaurar desplazamiento al cerrar

imageModal.addEventListener("close", () => {

    document.body.classList.remove("modal-open");

});


// Navegación con teclado

document.addEventListener("keydown", event => {

    if (!imageModal.open) return;


    if (event.key === "ArrowLeft") {

        event.preventDefault();

        changeImage(-1);

    }


    if (event.key === "ArrowRight") {

        event.preventDefault();

        changeImage(1);

    }


    if (event.key === "Escape") {

        event.preventDefault();

        closeImageModal();

    }

});


// ==========================================
// FILTRAR PROYECTOS
// ==========================================

function getFilteredProjects() {

    return projects.filter(project => {


        // Todos los proyectos

        if (currentFilter === "all") {

            return true;

        }


        // Todos los proyectos audiovisuales

        if (currentFilter === "video") {

            return Boolean(project.video);

        }


        // Categoría seleccionada

        return project.category === currentFilter;

    });

}


// ==========================================
// CREAR INFORMACIÓN DEL PROYECTO
// ==========================================

function createProjectInfo(project) {

    let roleContent = "";

    let linksContent = "";


    // Participación en proyectos de software

    if (project.role) {

        roleContent = `

            <div class="project-role">

                <h4>

                    ${t("role")}

                </h4>

                <p>

                    ${project.role[currentLanguage]}

                </p>

            </div>

        `;

    }


    // Enlaces a plataforma y repositorio

    if (project.website || project.github) {

        linksContent = `

            <div class="project-links">

                ${project.website ? `

                    <a

                        href="${project.website}"

                        target="_blank"

                        rel="noopener noreferrer"

                        class="btn primary"

                    >

                        ${t("website")}

                    </a>

                ` : ""}


                ${project.github ? `

                    <a

                        href="${project.github}"

                        target="_blank"

                        rel="noopener noreferrer"

                        class="btn secondary"

                    >

                        ${t("github")}

                    </a>

                ` : ""}

            </div>

        `;

    }


    return `

        <div class="project-info">

            <span class="project-category">

                ${categoryNames[project.category][currentLanguage]}

            </span>


            <h3>

                ${project.title[currentLanguage]}

            </h3>


            <p>

                ${project.description[currentLanguage]}

            </p>


            ${roleContent}


            <div class="tags">

                ${project.tags.map(tag => `

                    <span class="tag">

                        ${tag}

                    </span>

                `).join("")}

            </div>


            ${linksContent}

        </div>

    `;

}


// ==========================================
// MOSTRAR TODOS LOS PROYECTOS
// ==========================================

function renderProjects() {

    pauseAllVideos();

    projectsGrid.innerHTML = "";

    const filteredProjects =
        getFilteredProjects();


    // Mensaje si no existen proyectos

    if (filteredProjects.length === 0) {

        projectsGrid.innerHTML = `

            <div class="empty-state">

                ${t("empty")}

            </div>

        `;

        return;

    }


    // Crear tarjetas de proyectos

    filteredProjects.forEach((project, index) => {

        const card =
            document.createElement("article");

        card.className = "project-card";

        card.style.animationDelay =

            `${Math.min(index, 6) * 0.06}s`;


        let media = "";


        // Proyectos audiovisuales

        if (project.video) {

            media = createVideoMedia(project);

        }


        // Proyectos de software con imágenes

        else if (project.images) {

            card.classList.add("software-card");

            media = createSoftwareGallery(project);

        }


        // Proyectos sin imágenes

        else {

            media = `

                <div class="project-media software-cover">

                    <span>&lt;/&gt;</span>

                    <small>

                        SOFTWARE DEVELOPMENT

                    </small>

                </div>

            `;

        }


        // Construir tarjeta

        card.innerHTML = `

            ${media}

            ${createProjectInfo(project)}

        `;


        projectsGrid.appendChild(card);

    });


    // Activar reproductores

    setupVideos(projectsGrid);

}


// ==========================================
// ACTUALIZAR FILTROS
// ==========================================

function updateActiveFilter() {

    filterButtons.forEach(button => {

        const isActive =

            button.dataset.filter === currentFilter;


        button.classList.toggle(

            "active",

            isActive

        );


        button.setAttribute(

            "aria-pressed",

            String(isActive)

        );

    });

}


// ==========================================
// EVENTOS DE FILTROS
// ==========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        updateActiveFilter();

        renderProjects();

    });

});


// ==========================================
// CAMBIO DE IDIOMA
// ==========================================

function updateLanguage() {

    document.documentElement.lang =

        currentLanguage;


    // Traducir textos del HTML

    document.querySelectorAll("[data-es][data-en]")

        .forEach(element => {

            element.textContent =

                element.dataset[currentLanguage];

        });


    // Actualizar botón de idioma

    languageBtn.textContent =

        currentLanguage === "es" ? "EN" : "ES";


    languageBtn.setAttribute(

        "aria-label",

        currentLanguage === "es"

            ? "Switch to English"

            : "Cambiar a español"

    );


    // Actualizar visor de imágenes

    modalClose.setAttribute(

        "aria-label",

        t("close")

    );

    modalPrev.setAttribute(

        "aria-label",

        t("previous")

    );

    modalNext.setAttribute(

        "aria-label",

        t("next")

    );


    if (imageModal.open) {

        updateModalImage();

    }


    // Actualizar proyectos si están visibles

    const projectsSection =

        document.getElementById("proyectos");


    if (!projectsSection.hidden) {

        renderProjects();

    }

}


// ==========================================
// GUARDAR IDIOMA SELECCIONADO
// ==========================================

function saveLanguage() {

    try {

        localStorage.setItem(

            "vania-portfolio-language",

            currentLanguage

        );

    } catch (error) {

        console.warn(

            "No se pudo guardar el idioma."

        );

    }

}


function loadLanguage() {

    try {

        const savedLanguage =

            localStorage.getItem(

                "vania-portfolio-language"

            );


        if (

            savedLanguage === "es" ||

            savedLanguage === "en"

        ) {

            currentLanguage = savedLanguage;

        }

    } catch (error) {

        currentLanguage = "es";

    }

}


// ==========================================
// BOTÓN DE IDIOMA
// ==========================================

languageBtn.addEventListener("click", () => {

    currentLanguage =

        currentLanguage === "es" ? "en" : "es";


    saveLanguage();

    updateLanguage();

});


// ==========================================
// PAUSAR OTROS VIDEOS AUTOMÁTICAMENTE
// ==========================================

document.addEventListener("play", event => {

    if (event.target.tagName !== "VIDEO") {

        return;

    }


    document.querySelectorAll("video")

        .forEach(video => {

            if (video !== event.target) {

                video.pause();

            }

        });

}, true);


// ==========================================
// PAUSAR VIDEOS AL CAMBIAR DE PESTAÑA
// ==========================================

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        pauseAllVideos();

    }

});


// ==========================================
// MANEJO DE ERRORES EN IMÁGENES
// ==========================================

document.addEventListener("error", event => {

    const element = event.target;


    if (element.tagName !== "IMG") {

        return;

    }


    if (

        element.classList.contains("gallery-image") ||

        element.classList.contains("modal-image") ||

        element.closest(".gallery-thumbnail")

    ) {

        console.error(

            "No se pudo cargar la imagen:",

            element.src

        );

        element.alt = t("imageUnavailable");

    }

}, true);


// ==========================================
// INICIALIZAR PORTAFOLIO
// ==========================================

loadLanguage();

updateActiveFilter();

updateLanguage();

handleNavigation();


// ==========================================
// FIN DEL CÓDIGO
// VANIA LIMA — CREATIVE & TECH
// ==========================================