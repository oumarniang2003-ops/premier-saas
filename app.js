/**
 * Premier SaaS - Interactive Landing Page Logic
 * Features:
 * - Theme Switcher (Dark/Light mode)
 * - Mobile Menu Hamburger
 * - Pricing Toggle (Monthly/Yearly) with transition
 * - Showcase Tabs Switcher
 * - FAQ Accordion with height animation
 * - Scroll Reveal using Intersection Observer
 * - Fake Form Submission handling
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initPricing();
    initShowcase();
    initFAQ();
    initScrollReveal();
    initFormSubmit();
    initContactPage();
    initDashboardDemo();
});

/* ==========================================================================
   Theme Management
   ========================================================================== */
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const htmlElement = document.documentElement;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const activeTheme = savedTheme || systemTheme;

    htmlElement.setAttribute('data-theme', activeTheme);

    if (!themeBtn) return;

    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

/* ==========================================================================
   Mobile Navigation Menu
   ========================================================================== */
function initMobileMenu() {
    const hamburger = document.getElementById('menu-hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        const isOpened = hamburger.classList.toggle('active');
        navMenu.classList.toggle('mobile-active');
        
        // Simple animation details for hamburger
        if (isOpened) {
            hamburger.children[0].style.transform = 'translateY(8px) rotate(45deg)';
            hamburger.children[1].style.opacity = '0';
            hamburger.children[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '72px';
            navMenu.style.left = '0';
            navMenu.style.width = '100%';
            navMenu.style.backgroundColor = 'var(--bg-secondary)';
            navMenu.style.padding = '24px';
            navMenu.style.borderBottom = '1px solid var(--border-color)';
            navMenu.style.gap = '20px';
            navMenu.style.zIndex = '99';
        } else {
            resetHamburger();
        }
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                resetHamburger();
            }
        });
    });

    function resetHamburger() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('mobile-active');
        hamburger.children[0].style.transform = 'none';
        hamburger.children[1].style.opacity = '1';
        hamburger.children[2].style.transform = 'none';
        navMenu.removeAttribute('style');
    }
}

/* ==========================================================================
   Pricing Slider & Calculations
   ========================================================================== */
function initPricing() {
    const toggleBtn = document.getElementById('pricing-toggle-btn');
    if (!toggleBtn) return;
    const labelMonthly = document.getElementById('label-monthly');
    const labelYearly = document.getElementById('label-yearly');
    
    // Price elements
    const starterPrice = document.getElementById('price-starter');
    const proPrice = document.getElementById('price-pro');
    const agencyPrice = document.getElementById('price-agency');

    const prices = {
        starter: { monthly: 19, yearly: 15 },
        pro: { monthly: 49, yearly: 39 },
        agency: { monthly: 99, yearly: 79 }
    };

    toggleBtn.addEventListener('click', () => {
        const isYearly = toggleBtn.classList.toggle('active');
        labelMonthly.classList.toggle('active', !isYearly);
        labelYearly.classList.toggle('active', isYearly);

        // Animate price updates
        animatePriceChange(starterPrice, isYearly ? prices.starter.yearly : prices.starter.monthly);
        animatePriceChange(proPrice, isYearly ? prices.pro.yearly : prices.pro.monthly);
        animatePriceChange(agencyPrice, isYearly ? prices.agency.yearly : prices.agency.monthly);
    });

    function animatePriceChange(element, targetVal) {
        if (!element) return;
        element.style.opacity = '0';
        element.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            element.textContent = targetVal;
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 150);
    }
}

/* ==========================================================================
   Showcase Interactive Tabs
   ========================================================================== */
function initShowcase() {
    const tabs = document.querySelectorAll('.showcase-tab');
    const contents = document.querySelectorAll('.showcase-content');
    if (tabs.length === 0) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active classes
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Set clicked tab as active
            tab.classList.add('active');
            
            // Activate target content
            const targetId = tab.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   FAQ Accordion Panel
   ========================================================================== */
function initFAQ() {
    const triggers = document.querySelectorAll('.faq-trigger');
    if (triggers.length === 0) return;

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.parentElement;
            const content = trigger.nextElementSibling;
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

            // Close other FAQ items
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherTrigger = otherItem.querySelector('.faq-trigger');
                    const otherContent = otherItem.querySelector('.faq-content');
                    if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                    if (otherContent) {
                        otherContent.style.maxHeight = null;
                        otherContent.setAttribute('hidden', '');
                    }
                }
            });

            // Toggle active state on current item
            item.classList.toggle('active');
            trigger.setAttribute('aria-expanded', !isExpanded);

            if (content) {
                if (!isExpanded) {
                    content.removeAttribute('hidden');
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else {
                    content.style.maxHeight = null;
                    setTimeout(() => {
                        content.setAttribute('hidden', '');
                    }, 300); // Wait for transition to complete
                }
            }
        });
    });
}

/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
    const reveals = [
        '.section-header', 
        '.feature-card', 
        '.showcase-container', 
        '.testimonial-card', 
        '.pricing-card', 
        '.faq-item',
        '.cta-banner'
    ];

    // Add CSS reveal class dynamically
    reveals.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal');
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
}

/* ==========================================================================
   Form Submission Simulation
   ========================================================================== */
function initFormSubmit() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('cta-email-input');
        const submitBtn = document.getElementById('cta-submit-btn');
        const value = emailInput.value.trim();

        if (value) {
            // Loading state
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Success state
                form.innerHTML = `
                    <div class="form-success-message" style="
                        display: flex; 
                        flex-direction: column; 
                        align-items: center; 
                        gap: 12px; 
                        color: #10b981; 
                        font-weight: 600;
                        animation: fadeIn 0.4s ease-out;
                    ">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="
                            padding: 8px; 
                            background: rgba(16, 185, 129, 0.1); 
                            border-radius: 50%;
                        ">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>Merci ! Votre essai gratuit a été préparé pour ${value}.</span>
                        <span style="font-size: 13px; color: var(--text-secondary); font-weight: 400;">Consultez votre boîte mail d'ici quelques minutes.</span>
                    </div>
                `;
            }, 1200);
        }
    });
}

/* ==========================================================================
   Contact Page Form Validation & Feedback
   ========================================================================== */
function initContactPage() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('contact-submit-btn');
        const nameVal = document.getElementById('contact-name').value.trim();
        const emailVal = document.getElementById('contact-email').value.trim();

        if (nameVal && emailVal) {
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;

            setTimeout(() => {
                const cardWrapper = document.getElementById('contact-card-wrapper');
                if (cardWrapper) {
                    cardWrapper.innerHTML = `
                        <div class="form-success-container" style="animation: fadeIn 0.5s ease-out;">
                            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="
                                padding: 12px; 
                                background: rgba(16, 185, 129, 0.1); 
                                border-radius: 50%;
                                margin-bottom: 16px;
                                color: #10b981;
                            ">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                            <h3 style="font-size: 22px; font-weight: 700; margin-bottom: 8px; color: var(--text-primary);">Message envoyé !</h3>
                            <p style="color: var(--text-secondary); margin-bottom: 8px; font-size: 15px;">Merci pour votre message, ${nameVal}.</p>
                            <p style="font-size: 13px; color: var(--text-muted); line-height: 1.6;">Notre équipe commerciale ou technique reviendra vers vous à l'adresse <strong>${emailVal}</strong> sous 24 heures.</p>
                        </div>
                    `;
                }
            }, 1200);
        }
    });
}

/* ==========================================================================
   Interactive Dashboard Demo Functionality
   ========================================================================== */
function initDashboardDemo() {
    const sidebarItems = document.querySelectorAll('.sidebar-menu-item');
    const screens = document.querySelectorAll('.demo-screen');
    const screenTitle = document.getElementById('active-screen-title');

    if (sidebarItems.length === 0 || screens.length === 0) return;

    // 1. App Navigation Logic
    sidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active state from all items and screens
            sidebarItems.forEach(i => i.classList.remove('active'));
            screens.forEach(s => s.classList.remove('active'));

            // Activate current item and screen
            item.classList.add('active');
            const targetScreenId = item.getAttribute('data-screen');
            const targetScreen = document.getElementById(targetScreenId);
            if (targetScreen) {
                targetScreen.classList.add('active');
            }

            // Update Header title
            if (screenTitle) {
                const cleanName = item.querySelector('span').textContent;
                screenTitle.textContent = `${cleanName} — Premier App`;
            }
        });
    });

    // 2. Kanban Board Badges & Drag-and-Drop
    updateKanbanBadges();

    const kanbanCards = document.querySelectorAll('.kanban-task-card');
    const kanbanWrappers = document.querySelectorAll('.kanban-cards-wrapper');

    kanbanCards.forEach(card => {
        card.addEventListener('dragstart', () => {
            card.classList.add('dragging');
        });
        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
            updateKanbanBadges();
        });
    });

    kanbanWrappers.forEach(wrapper => {
        wrapper.addEventListener('dragover', (e) => {
            e.preventDefault();
            const draggingCard = document.querySelector('.dragging');
            if (draggingCard) {
                wrapper.appendChild(draggingCard);
            }
        });
    });

    // Fallback: click to move task (defines on window so onclick attribute in HTML can access it)
    window.moveTask = function(taskId) {
        const card = document.getElementById(taskId);
        if (!card) return;

        const todoCol = document.getElementById('wrapper-todo');
        const progressCol = document.getElementById('wrapper-progress');
        const doneCol = document.getElementById('wrapper-done');
        const currentWrapper = card.parentElement;

        if (currentWrapper === todoCol) {
            progressCol.appendChild(card);
        } else if (currentWrapper === progressCol) {
            doneCol.appendChild(card);
            const footerText = card.querySelector('.task-footer span');
            if (footerText) footerText.textContent = 'Complété';
        } else {
            todoCol.appendChild(card);
            const footerText = card.querySelector('.task-footer span');
            if (footerText) footerText.textContent = 'Échéance: 25 Juin';
        }
        updateKanbanBadges();
    };

    function updateKanbanBadges() {
        const todoCount = document.getElementById('wrapper-todo') ? document.getElementById('wrapper-todo').children.length : 0;
        const progressCount = document.getElementById('wrapper-progress') ? document.getElementById('wrapper-progress').children.length : 0;
        const doneCount = document.getElementById('wrapper-done') ? document.getElementById('wrapper-done').children.length : 0;

        const todoBadge = document.getElementById('badge-todo');
        const progressBadge = document.getElementById('badge-progress');
        const doneBadge = document.getElementById('badge-done');

        if (todoBadge) todoBadge.textContent = todoCount;
        if (progressBadge) progressBadge.textContent = progressCount;
        if (doneBadge) doneBadge.textContent = doneCount;
    }

    // 3. Live Invoice Form Updates
    const invClientInput = document.getElementById('invoice-client');
    const invAmountInput = document.getElementById('invoice-amount');
    const invNumberInput = document.getElementById('invoice-number');
    const invDescInput = document.getElementById('invoice-desc');
    const btnCreateInvoice = document.getElementById('btn-create-invoice-demo');

    if (invClientInput && invAmountInput && invNumberInput && invDescInput) {
        const updateInvoicePreview = () => {
            const clientVal = invClientInput.value || 'Client';
            const amountVal = parseFloat(invAmountInput.value) || 0;
            const numberVal = invNumberInput.value || 'FA-2026-XXX';
            const descVal = invDescInput.value || 'Description de la prestation...';

            const formatCurrency = (val) => {
                return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(val);
            };

            const previewClient = document.getElementById('preview-client');
            const previewNo = document.getElementById('preview-no');
            const previewDesc = document.getElementById('preview-desc');
            const previewCost = document.getElementById('preview-cost');
            const previewTotal = document.getElementById('preview-total');

            if (previewClient) previewClient.textContent = clientVal;
            if (previewNo) previewNo.textContent = numberVal;
            if (previewDesc) previewDesc.textContent = descVal;
            if (previewCost) previewCost.textContent = formatCurrency(amountVal);
            if (previewTotal) previewTotal.textContent = formatCurrency(amountVal);
        };

        invClientInput.addEventListener('input', updateInvoicePreview);
        invAmountInput.addEventListener('input', updateInvoicePreview);
        invNumberInput.addEventListener('input', updateInvoicePreview);
        invDescInput.addEventListener('input', updateInvoicePreview);

        if (btnCreateInvoice) {
            btnCreateInvoice.addEventListener('click', () => {
                const originalText = btnCreateInvoice.textContent;
                btnCreateInvoice.textContent = 'Génération du PDF...';
                btnCreateInvoice.disabled = true;

                // Animate preview sheet outline briefly
                const sheet = document.getElementById('billing-sheet-preview');
                if (sheet) {
                    sheet.style.transition = 'box-shadow 0.3s ease';
                    sheet.style.boxShadow = '0 0 25px rgba(139, 92, 246, 0.4)';
                }

                setTimeout(() => {
                    btnCreateInvoice.textContent = '✓ Facture générée avec succès';
                    btnCreateInvoice.style.background = '#10b981';

                    if (sheet) {
                        sheet.style.boxShadow = '';
                    }

                    setTimeout(() => {
                        btnCreateInvoice.textContent = originalText;
                        btnCreateInvoice.disabled = false;
                        btnCreateInvoice.style.background = '';
                    }, 2000);
                }, 1200);
            });
        }
    }

    // 4. AI Assistant Chat Bot Simulation
    const aiChatMessages = document.getElementById('ai-chat-messages');
    const aiTextInput = document.getElementById('ai-text-input');
    const aiBtnSend = document.getElementById('ai-btn-send');

    if (aiChatMessages && aiTextInput && aiBtnSend) {
        const sendUserMessage = (text) => {
            if (!text.trim()) return;

            // 1. Append User bubble
            const userBubble = document.createElement('div');
            userBubble.className = 'ai-bubble user';
            userBubble.textContent = text;
            aiChatMessages.appendChild(userBubble);
            aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

            // 2. Append typing indicator
            const typingBubble = document.createElement('div');
            typingBubble.className = 'ai-bubble assistant';
            typingBubble.id = 'ai-typing-indicator';
            typingBubble.innerHTML = `
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            `;
            aiChatMessages.appendChild(typingBubble);
            aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

            // 3. Clear text input
            aiTextInput.value = '';

            // 4. Trigger response delay
            setTimeout(() => {
                // Remove indicator
                const indicator = document.getElementById('ai-typing-indicator');
                if (indicator) indicator.remove();

                // Compute contextual answer
                let reply = '';
                const query = text.toLowerCase();

                if (query.includes('relancer') || query.includes('client')) {
                    reply = `Voici un modèle de relance poli rédigé par l'IA :\n\n"Objet : Rappel — Facture en attente de règlement\n\nBonjour,\nSauf erreur de notre part, le règlement de la facture FA-2026-004 pour la prestation de développement ne nous est pas encore parvenu. Nous vous prions de bien vouloir procéder à son règlement sous 48h. Si vous avez déjà effectué le virement, veuillez ignorer ce message.\n\nCordialement,\nJean Martin"`;
                } else if (query.includes('proposition') || query.includes('contrat') || query.includes('rédiger')) {
                    reply = `Proposition Commerciale IA (Brouillon) :\n\n"Périmètre du Projet : Design du Dashboard & Intégration API de facturation.\nTarif journalier (TJM) : 500 € HT\nLivraison prévue : Mi-Juillet 2026\n\nConditions de paiement : 30% d'acompte au démarrage, 70% à la livraison finale."`;
                } else if (query.includes('trésorerie') || query.includes('analyser') || query.includes('financ')) {
                    reply = `Analyse financière IA :\n\n- Revenu Mensuel : 14 250 € (en hausse de +12.4%)\n- Taux de recouvrement des factures : 100% (grâce aux relances automatiques)\n- Période creuse estimée : Août (historiquement -15% d'activité)\n- Conseil : Prévoyez 3 000 € de côté pour compenser les cotisations sociales du trimestre prochain.`;
                } else {
                    reply = `Je suis l'assistant intelligent de Premier. Pour intégrer cette IA à vos propres mails, générer des relances sur-mesure pour vos vrais clients et analyser vos vraies données bancaires, créez un compte d'essai gratuit Premier !`;
                }

                // Format paragraphs / linebreaks in reply
                const assistantBubble = document.createElement('div');
                assistantBubble.className = 'ai-bubble assistant';
                assistantBubble.innerHTML = reply.replace(/\n/g, '<br>');
                aiChatMessages.appendChild(assistantBubble);
                aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

            }, 1500);
        };

        // Send by button
        aiBtnSend.addEventListener('click', () => {
            sendUserMessage(aiTextInput.value);
        });

        // Send by Enter key
        aiTextInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendUserMessage(aiTextInput.value);
            }
        });

        // Register suggestions globally for click bindings
        window.triggerAISuggestion = function(promptText) {
            sendUserMessage(promptText);
        };
    }
}

