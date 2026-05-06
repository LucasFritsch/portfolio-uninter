/* MENU HAMBURGUER (MOBILE) */
const btnMenu = document.getElementById('btn-menu');
const navEl = document.getElementById('nav-principal');

btnMenu.addEventListener('click', () => {
    const aberto = navEl.classList.toggle('aberto');
    btnMenu.setAttribute('aria-expanded', aberto);
});

// Fecha o menu ao clicar em qualquer link de navegação
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
    navEl.classList.remove('aberto');
    btnMenu.setAttribute('aria-expanded', 'false');
    });
});

/* DESTAQUE DO LINK ATIVO NO MENU */
const secoes = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(
    entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
        // Remove a classe ativa de todos os links
        navLinks.forEach(l => l.classList.remove('ativo'));
        // Adiciona somente no link correspondente à seção visível
        const linkAtivo = document.querySelector(
            '.nav-link[href="#' + entry.target.id + '"]'
        );
        if (linkAtivo) linkAtivo.classList.add('ativo');
        }
    });
    },
    { threshold: 0.2 } // ativa quando 20% da seção é visível
);

secoes.forEach(sec => observer.observe(sec));

/* VALIDAÇÃO E SIMULAÇÃO DE ENVIO DO FORMULÁRIO */
const form          = document.getElementById('form-contato');
const campoNome     = document.getElementById('campo-nome');
const campoEmail    = document.getElementById('campo-email');
const campoMsg      = document.getElementById('campo-mensagem');
const grupoNome     = document.getElementById('grupo-nome');
const grupoEmail    = document.getElementById('grupo-email');
const grupoMsg      = document.getElementById('grupo-mensagem');
const modal         = document.getElementById('modal-sucesso');
const btnFecharMod  = document.getElementById('btn-fechar-modal');
const modalNomeEl   = document.getElementById('modal-nome-usuario');

// Expressão que valida formato de e-mail
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Função auxiliar: marca campo como erro ou limpa o erro
function setErro(grupo, campo, ativo) {
    if (ativo) {
    grupo.classList.add('erro');
    } else {
    grupo.classList.remove('erro');
    }
}

// Submissão do formulário
form.addEventListener('submit', function (e) {
    e.preventDefault(); // Impede o envio padrão

    let valido = true;

    const nome = campoNome.value.trim();
    if (!nome) {
    setErro(grupoNome, campoNome, true);
    valido = false;
    } else {
    setErro(grupoNome, campoNome, false);
    }

    // Valida: e-mail não pode ser vazio e deve ter formato correto
    const email = campoEmail.value.trim();
    if (!email || !regexEmail.test(email)) {
    setErro(grupoEmail, campoEmail, true);
    valido = false;
    } else {
    setErro(grupoEmail, campoEmail, false);
    }

    const mensagem = campoMsg.value.trim();
    if (!mensagem) {
    setErro(grupoMsg, campoMsg, true);
    valido = false;
    } else {
    setErro(grupoMsg, campoMsg, false);
    }

    if (valido) {
    // Personaliza confirmação de envio com o nome do usuário
    modalNomeEl.textContent = nome;
    modal.classList.add('aberto');

    // Limpa todos os campos do formulário após o envio
    form.reset();
    }
});

btnFecharMod.addEventListener('click', () => {
    modal.classList.remove('aberto');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
    modal.classList.remove('aberto');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('aberto')) {
    modal.classList.remove('aberto');
    }
});

[campoNome, campoEmail, campoMsg].forEach((campo, i) => {
    const grupos = [grupoNome, grupoEmail, grupoMsg];
    campo.addEventListener('input', () => setErro(grupos[i], campo, false));
});
