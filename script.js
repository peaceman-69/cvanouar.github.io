/*------ Navigation et sections --------*/
const header = document.querySelector(".header");
const navToggler = document.querySelector(".nav-toggler");
const overlay = document.querySelector(".overlay");
const navLinks = document.querySelectorAll(".nav-item");
const popup = document.querySelector(".portfolio-popup");
const main = document.querySelector(".main");
let currentSection = document.querySelector("section.active") || document.querySelector("#home");

function closeNav(){
    header.classList.remove("active");
    navToggler.setAttribute("aria-expanded", "false");
    document.body.classList.remove("hide-scrolling");
}

function openNav(){
    header.classList.add("active");
    navToggler.setAttribute("aria-expanded", "true");
    document.body.classList.add("hide-scrolling");
}

navToggler.addEventListener("click", () => {
    if(header.classList.contains("active")){
        closeNav();
    } else {
        openNav();
    }
});

function setActiveLink(hash){
    navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === hash;
        link.classList.toggle("active", isActive);
        if(isActive){
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function showSection(hash, animate = true){
    const target = document.querySelector(hash);
    if(!target || target.tagName !== "SECTION" || target === currentSection){
        return false;
    }

    if(!animate){
        if(currentSection){
            currentSection.classList.remove("active", "fade-out");
        }
        target.classList.add("active");
        currentSection = target;
        setActiveLink(hash);
        window.scrollTo(0, 0);
        return true;
    }

    overlay.classList.add("active");
    navToggler.classList.add("hide");
    if(currentSection){
        currentSection.classList.add("fade-out");
    }
    document.body.classList.add("hide-scrolling");

    setTimeout(() => {
        if(currentSection){
            currentSection.classList.remove("active", "fade-out");
        }
        target.classList.add("active");
        currentSection = target;
        window.scrollTo(0, 0);
        document.body.classList.remove("hide-scrolling");
        navToggler.classList.remove("hide");
        overlay.classList.remove("active");
        setActiveLink(hash);
        if(history.replaceState){
            history.replaceState(null, "", hash);
        }
    }, 400);

    return true;
}

document.addEventListener("click", (e) => {
    const link = e.target.closest(".link-item");
    if(!link){
        return;
    }
    const hash = link.getAttribute("href");
    if(!hash || hash.charAt(0) !== "#"){
        return;
    }
    e.preventDefault();
    closeNav();
    showSection(hash);
});

/* Lien direct (ex. #about ou #contact) au chargement */
(function initFromHash(){
    const hash = window.location.hash;
    if(hash && /^#[A-Za-z][\w-]*$/.test(hash)){
        const target = document.querySelector(hash);
        if(target && target.tagName === "SECTION"){
            showSection(hash, false);
            return;
        }
    }
    setActiveLink("#" + (currentSection ? currentSection.id : "home"));
})();

/* Changement manuel de l'ancre dans l'URL */
window.addEventListener("hashchange", () => {
    const hash = window.location.hash;
    if(hash && /^#[A-Za-z][\w-]*$/.test(hash)){
        closeNav();
        showSection(hash, false);
    }
});

/*-------- Onglets Études / Expériences --------*/
const tabsContainer = document.querySelector(".about-tabs");
const aboutSection = document.querySelector(".about-section");

tabsContainer.addEventListener("click", (e) => {
    const tab = e.target.closest(".tab-item");
    if(!tab || tab.classList.contains("active")){
        return;
    }
    const previousTab = tabsContainer.querySelector(".tab-item.active");
    if(previousTab){
        previousTab.classList.remove("active");
        previousTab.setAttribute("aria-selected", "false");
    }
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const target = tab.getAttribute("data-target");
    const previousContent = aboutSection.querySelector(".tab-content.active");
    if(previousContent){
        previousContent.classList.remove("active");
    }
    const nextContent = aboutSection.querySelector(target);
    if(nextContent){
        nextContent.classList.add("active");
    }
});

/*-------- Portfolio (fenêtre de détails) --------*/
let lastTrigger = null;

function openProjectPopup(item){
    const itemThumb = item.querySelector(".portfolio-item-thumbnail img");
    const popupThumb = document.querySelector(".pp-thumbnail img");
    popupThumb.src = itemThumb.src;
    popupThumb.alt = itemThumb.alt;

    document.querySelector(".pp-header h3").textContent =
        item.querySelector(".portfolio-item-title").textContent.trim();

    document.querySelector(".pp-body").innerHTML =
        item.querySelector(".portfolio-item-details").innerHTML;

    closeNav();
    popup.classList.add("open");
    popup.scrollTop = 0;
    document.body.classList.add("hide-scrolling");
    main.classList.add("fade-out");
    document.querySelector(".pp-close").focus();
}

function closeProjectPopup(){
    popup.classList.remove("open");
    document.body.classList.remove("hide-scrolling");
    main.classList.remove("fade-out");
    if(lastTrigger){
        lastTrigger.focus();
    }
}

document.addEventListener("click", (e) => {
    const btn = e.target.closest(".view-project-btn");
    if(!btn){
        return;
    }
    lastTrigger = btn;
    openProjectPopup(btn.closest(".portfolio-item"));
});

document.querySelector(".pp-close").addEventListener("click", closeProjectPopup);

popup.addEventListener("click", (e) => {
    if(e.target === popup || e.target.classList.contains("pp-inner")){
        closeProjectPopup();
    }
});

document.addEventListener("keydown", (e) => {
    if(e.key !== "Escape"){
        return;
    }
    if(popup.classList.contains("open")){
        closeProjectPopup();
    } else if(header.classList.contains("active")){
        closeNav();
    }
});
