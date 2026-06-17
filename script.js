document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Header no Scroll
    const header = document.querySelector('.header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Executa ao carregar a página caso já esteja scrollado

    // 2. Menu Mobile (Hamburguer)
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Efeito visual no botão hamburguer
        const spans = menuToggle.querySelectorAll('span');
        if (menuToggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Fechar menu ao clicar em qualquer link de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 3. Accordion do FAQ (Perguntas Frequentes)
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionButton = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        questionButton.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Fechar todos os outros FAQs abertos
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Toggle do item atual
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                item.classList.add('active');
                // scrollHeight calcula a altura exata do conteúdo para fazer transição suave com max-height
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // 4. Envio Simulado do Formulário de Contato com Validação
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Obter os valores do formulário
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            // Desabilitar o botão de envio durante a simulação
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            // Simulação de requisição API / Envio (1.5 segundos)
            setTimeout(() => {
                // Restaurar botão
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;

                // Mostrar feedback de sucesso
                formFeedback.className = 'form-feedback success';
                formFeedback.style.display = 'block';
                formFeedback.innerHTML = `
                    <strong>Obrigado pelo contato, ${name.split(' ')[0]}!</strong><br>
                    Sua mensagem sobre o serviço de <em>"${getServiceName(service)}"</em> foi enviada com sucesso.<br>
                    Nossa auxiliar de saúde bucal entrará em contato pelo número <strong>${phone}</strong> em breve para agendar seu horário.
                `;

                // Limpar o formulário
                contactForm.reset();

                // Focar no feedback
                formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                // Ocultar feedback após 10 segundos
                setTimeout(() => {
                    formFeedback.style.animation = 'fadeOut 1s forwards';
                    setTimeout(() => {
                        formFeedback.style.display = 'none';
                        formFeedback.style.animation = '';
                    }, 1000);
                }, 10000);

            }, 1500);
        });
    }

    // Helper para traduzir o nome do serviço para exibição amigável
    function getServiceName(val) {
        switch(val) {
            case 'geral': return 'Consulta Geral / Limpeza';
            case 'canal': return 'Tratamento de Canal (Endodontia)';
            case 'urgencia': return 'Urgência Odontológica (Dor aguda)';
            case 'estetica': return 'Restauração / Estética';
            default: return 'Outro Procedimento';
        }
    }
});
