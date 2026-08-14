/* ==================================================
   ELEMENTOS
================================================== */

const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

const appointmentForm = document.querySelector("#appointmentForm");
const appointmentModal = document.querySelector("#appointmentModal");

const modalClose = document.querySelector(".modal-close");
const modalOverlay = document.querySelector(".appointment-modal-overlay");

const appointmentSummary = document.querySelector("#appointmentSummary");
const confirmWhatsapp = document.querySelector("#confirmWhatsapp");

const procedureLinks = document.querySelectorAll(".procedure-link");
const navLinks = document.querySelectorAll(".nav a");


/* ==================================================
   HEADER AO ROLAR
================================================== */

function handleHeaderScroll() {
    if (!header) return;

    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", handleHeaderScroll);

handleHeaderScroll();


/* ==================================================
   MENU MOBILE
================================================== */

if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");
        nav.classList.toggle("active");

        const menuAberto = nav.classList.contains("active");

        menuToggle.setAttribute(
            "aria-expanded",
            menuAberto ? "true" : "false"
        );
    });

}


/* ==================================================
   FECHAR MENU AO CLICAR EM LINK
================================================== */

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (!nav || !menuToggle) return;

        nav.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    });

});


/* ==================================================
   FECHAR MENU CLICANDO FORA
================================================== */

document.addEventListener("click", (event) => {

    if (!nav || !menuToggle) return;

    const clicouNoMenu = nav.contains(event.target);
    const clicouNoBotao = menuToggle.contains(event.target);

    if (!clicouNoMenu && !clicouNoBotao) {

        nav.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    }

});


/* ==================================================
   SCROLL SUAVE
================================================== */

const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const href = link.getAttribute("href");

        if (!href || href === "#") return;

        const section = document.querySelector(href);

        if (!section) return;

        event.preventDefault();

        const headerHeight = header
            ? header.offsetHeight
            : 0;

        const sectionPosition =
            section.getBoundingClientRect().top +
            window.scrollY -
            headerHeight;

        window.scrollTo({
            top: sectionPosition,
            behavior: "smooth"
        });

    });

});


/* ==================================================
   PROCEDIMENTOS -> AGENDAMENTO
================================================== */

procedureLinks.forEach((button) => {

    button.addEventListener("click", () => {

        const procedure =
            button.getAttribute("data-procedure");

        const select =
            document.querySelector("#procedure");

        if (select && procedure) {
            select.value = procedure;
        }

    });

});


/* ==================================================
   DATA MÍNIMA DO AGENDAMENTO
================================================== */

const dateInput = document.querySelector("#date");

if (dateInput) {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    dateInput.min =
        `${year}-${month}-${day}`;

}


/* ==================================================
   FORMATAR TELEFONE
================================================== */

const phoneInput = document.querySelector("#phone");

if (phoneInput) {

    phoneInput.addEventListener("input", (event) => {

        let value =
            event.target.value.replace(/\D/g, "");

        value = value.substring(0, 11);

        if (value.length > 10) {

            value = value.replace(
                /^(\d{2})(\d{5})(\d{4})$/,
                "($1) $2-$3"
            );

        } else if (value.length > 6) {

            value = value.replace(
                /^(\d{2})(\d{4})(\d{0,4})$/,
                "($1) $2-$3"
            );

        } else if (value.length > 2) {

            value = value.replace(
                /^(\d{2})(\d+)/,
                "($1) $2"
            );

        } else if (value.length > 0) {

            value = value.replace(
                /^(\d*)/,
                "($1"
            );

        }

        event.target.value = value;

    });

}


/* ==================================================
   FORMATAR DATA
================================================== */

function formatDate(date) {

    if (!date) return "";

    const parts = date.split("-");

    if (parts.length !== 3) {
        return date;
    }

    return `${parts[2]}/${parts[1]}/${parts[0]}`;

}


/* ==================================================
   PEGAR TEXTO DO SELECT
================================================== */

function getSelectedText(select) {

    if (!select) return "";

    const option =
        select.options[select.selectedIndex];

    if (!option) return "";

    return option.textContent.trim();

}


/* ==================================================
   ABRIR MODAL
================================================== */

function openModal() {

    if (!appointmentModal) return;

    appointmentModal.classList.add("active");

    appointmentModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow = "hidden";

}


/* ==================================================
   FECHAR MODAL
================================================== */

function closeModal() {

    if (!appointmentModal) return;

    appointmentModal.classList.remove("active");

    appointmentModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow = "";

}


/* ==================================================
   BOTÃO FECHAR MODAL
================================================== */

if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeModal
    );

}


/* ==================================================
   FECHAR CLICANDO NO FUNDO
================================================== */

if (modalOverlay) {

    modalOverlay.addEventListener(
        "click",
        closeModal
    );

}


/* ==================================================
   FECHAR COM ESC
================================================== */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeModal();
    }

});


/* ==================================================
   FORMULÁRIO DE AGENDAMENTO
================================================== */

if (appointmentForm) {

    appointmentForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            const name =
                document.querySelector("#name");

            const phone =
                document.querySelector("#phone");

            const procedure =
                document.querySelector("#procedure");

            const professional =
                document.querySelector("#professional");

            const date =
                document.querySelector("#date");

            const time =
                document.querySelector("#time");


            /* ==============================
               VALIDAÇÃO
            ============================== */

            if (
                !name ||
                !phone ||
                !procedure ||
                !professional ||
                !date ||
                !time
            ) {
                return;
            }


            if (
                !name.value.trim() ||
                !phone.value.trim() ||
                !procedure.value ||
                !professional.value ||
                !date.value ||
                !time.value
            ) {

                alert(
                    "Por favor, preencha todos os campos."
                );

                return;
            }


            /* ==============================
               DADOS
            ============================== */

            const procedureText =
                getSelectedText(procedure);

            const professionalText =
                getSelectedText(professional);

            const formattedDate =
                formatDate(date.value);


            /* ==============================
               RESUMO DO MODAL
            ============================== */

            if (appointmentSummary) {

                appointmentSummary.innerHTML = `
                    <strong>Paciente:</strong>
                    ${name.value.trim()}
                    
                    <br><br>

                    <strong>Procedimento:</strong>
                    ${procedureText}

                    <br>

                    <strong>Profissional:</strong>
                    ${professionalText}

                    <br>

                    <strong>Data:</strong>
                    ${formattedDate}

                    <br>

                    <strong>Horário:</strong>
                    ${time.value}
                `;

            }


            /* ==============================
               MENSAGEM WHATSAPP
            ============================== */

            const message = `
Olá! Gostaria de confirmar meu agendamento na Clínica Aura.

Nome: ${name.value.trim()}
Telefone: ${phone.value.trim()}
Procedimento: ${procedureText}
Profissional: ${professionalText}
Data: ${formattedDate}
Horário: ${time.value}
            `.trim();


            /* ==============================
               LINK WHATSAPP
            ============================== */

            if (confirmWhatsapp) {

                const whatsappNumber =
                    "5582999999999";

                confirmWhatsapp.href =
                    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

            }


            /* ==============================
               ABRIR CONFIRMAÇÃO
            ============================== */

            openModal();

        }
    );

}


/* ==================================================
   ANIMAÇÃO AO APARECER NA TELA
================================================== */

const animatedElements =
    document.querySelectorAll(`
        .procedure-card,
        .result-card,
        .professional-card,
        .testimonial-card,
        .contact-card,
        .benefit-item
    `);


if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "show"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    animatedElements.forEach((element) => {

        element.classList.add("reveal");

        observer.observe(element);

    });

} else {

    animatedElements.forEach((element) => {
        element.classList.add("show");
    });

}