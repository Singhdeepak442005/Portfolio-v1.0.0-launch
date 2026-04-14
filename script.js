document.addEventListener("DOMContentLoaded", function () {

    // 1. Typing Effect
    const typingLine = document.getElementById("typing-line");
    const textStr = "WebSecurity Enthusiast | WebApplication Security & VAPT Enthusiast";
    let idx = 0;

    function typeEffect() {
        if (typingLine && idx < textStr.length) {
            typingLine.textContent += textStr.charAt(idx);
            idx++;
            setTimeout(typeEffect, 50);
        }
    }
    if (typingLine) {
        typingLine.textContent = "";
        typeEffect();
    }

    // 2. Skills Progress Bars Animation
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll(".progress-bar");
                bars.forEach(function(bar) {
                    bar.style.width = bar.getAttribute("data-width");
                });
            }
        });
    }, { threshold: 0.3 });

    const skillsSec = document.querySelector("#skills");
    if (skillsSec) skillsObserver.observe(skillsSec);


    // 3. Cards & Form Reveal Animation (FIXED: Dono sides saath mein load honge)
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project-card, .edu-card, .certificate-card, .info-card, .form-wrapper').forEach((el) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px) scale(0.98)';
        el.style.transition = `all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)`;
        revealObserver.observe(el);
    });


    // 4. WhatsApp Form Submission & Success Pop-up (FIXED URL)
    const waForm = document.getElementById('professional-wa-form');
    const successOverlay = document.getElementById('successOverlay');

    if (waForm) {
        waForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('user-name').value.trim();
            const email = document.getElementById('user-email').value.trim();
            const subject = document.getElementById('user-subject').value.trim();
            const message = document.getElementById('user-message').value.trim();

            if (!name || !email || !subject || !message) {
                alert("Please fill all fields.");
                return;
            }

            const myNumber = "918928311874";
            const waMsg = `*NEW INQUIRY*\n*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject}\n*Message:* ${message}`;
            const encodedMsg = encodeURIComponent(waMsg);
            
            const finalUrl = `https://wa.me{myNumber}?text=${encodedMsg}`;

            window.open(finalUrl, '_blank');

            if (successOverlay) {
                successOverlay.style.display = 'flex';
                successOverlay.classList.add('active');

                setTimeout(() => {
                    successOverlay.classList.remove('active');
                    successOverlay.style.display = 'none';
                    waForm.reset();
                }, 3000);
            }
        });
    }

    // 5. Modal System (Reports & Certificates)
    window.openModal = function(btn) {
        const d = btn.dataset;
        const existing = document.getElementById("activeModal");
        if(existing) existing.remove();

        const imgHTML = d.img ? `<img src="${d.img}" class="modal-cert-full-img" alt="Details">` : "";

        const modalHTML = `
        <div id="activeModal">
            <div id="modalBox">
                <span onclick="closeModal()" class="modal-close-x">&times;</span>
                <div class="modal-info-row">
                    <span class="modal-label">Title</span>
                    <span class="modal-value">${d.title || "Information"}</span>
                </div>
                ${imgHTML}
                <div class="modal-desc-box">
                    <span class="modal-label">Details</span>
                    <p class="modal-desc-text">${d.desc || "No description available."}</p>
                </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        setTimeout(() => {
            document.getElementById("activeModal").classList.add("show");
        }, 10);
    };

    window.closeModal = function() {
        const modal = document.getElementById("activeModal");
        if(modal) {
            modal.classList.remove("show");
            setTimeout(() => { modal.remove(); }, 400);
        }
    };

});
