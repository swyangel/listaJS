/* =========================================
   01. SELEÇÃO POR ID E ALTERAÇÃO DE TEXTO
   ========================================= */
const titulo = document.getElementById('titulo_principal');
if (titulo) {
    titulo.innerText = "Título Alterado via JS!";
}

/* =========================================
   02. SELEÇÃO MÚLTIPLA E ESTILIZAÇÃO
   ========================================= */
const paragrafosTexto = document.querySelectorAll('.texto');
paragrafosTexto.forEach(p => {
    p.style.color = "blue";
});

/* =========================================
   03. O PODER DO QUERYSELECTOR
   ========================================= */
const primeiroItem = document.querySelector('ul#lista_exemplo li');
if (primeiroItem) {
    primeiroItem.innerText += " - PRIMEIRO!";
}

/* =========================================
   04. O EVENTO DE CLIQUE (ADDEVENTLISTENER)
   ========================================= */
const btnAlerta = document.getElementById('btn_alerta');
btnAlerta?.addEventListener('click', () => {
    alert("Você clicou no botão!");
});

/* =========================================
   05. CAPTURANDO VALOR DE INPUT
   ========================================= */
const btnEnviar = document.getElementById('btn_enviar');
const inputDados = document.getElementById('input_dados');
btnEnviar?.addEventListener('click', () => {
    console.log("Valor digitado:", inputDados.value);
});

/* =========================================
   06. MANIPULAÇÃO DE ATRIBUTOS (SRC)
   ========================================= */
const btnImagem = document.getElementById('btn_trocar_imagem');
const imgElemento = document.getElementById('imagem_dinamica');
btnImagem?.addEventListener('click', () => {
    imgElemento.setAttribute('src', 'https://picsum.photos/200/200?random=1');
});

/* =========================================
   07. ALTERANDO ESTILOS DIRETAMENTE
   ========================================= */
const caixaEstilo = document.getElementById('caixa_exemplo');
if (caixaEstilo) {
    caixaEstilo.style.backgroundColor = "green";
    caixaEstilo.style.borderRadius = "50%";
}

/* =========================================
   08. DARK MODE SIMPLES (CLASSLIST.TOGGLE)
   ========================================= */
const btnTema = document.getElementById('btn_alternar_tema');
btnTema?.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});

/* =========================================
   09. CRIANDO ELEMENTOS DO ZERO (CREATEELEMENT)
   ========================================= */
const divPai = document.getElementById('container_vazio');
const novoParagrafo = document.createElement('p');
novoParagrafo.innerText = "Este parágrafo foi criado dinamicamente!";
divPai?.appendChild(novoParagrafo);

/* =========================================
   10. REMOVENDO ELEMENTOS (REMOVE)
   ========================================= */
const btnRemover = document.getElementById('btn_remover_ultimo');
btnRemover?.addEventListener('click', () => {
    const lista = document.querySelectorAll('#lista_itens li');
    if (lista.length > 0) {
        lista[lista.length - 1].remove();
    }
});

/* =========================================
   11. CAPTURANDO TECLAS (EVENTO KEYBOARD)
   ========================================= */
const inputKey = document.getElementById('input_teclado');
inputKey?.addEventListener('keydown', (event) => {
    if (event.key === "Enter") {
        alert("Você pressionou Enter e confirmou o envio!");
    }
});

/* =========================================
   12. PREVENINDO COMPORTAMENTO PADRÃO
   ========================================= */
const formPrincipal = document.getElementById('form_teste');
formPrincipal?.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log("Envio cancelado. Página não recarregou.");
});

/* =========================================
   13. CONTAGEM DE ELEMENTOS DINÂMICA
   ========================================= */
const itensContagem = document.querySelectorAll('#lista_contagem li');
const spanContador = document.getElementById('total_contador');
if (spanContador) {
    spanContador.innerText = itensContagem.length;
}

/* =========================================
   14. DESABILITANDO BOTÕES
   ========================================= */
const btnProcessar = document.getElementById('btn_processar');
btnProcessar?.addEventListener('click', function() {
    this.innerText = "Processando...";
    this.disabled = true;
});

/* =========================================
   15. TODO LIST BÁSICO
   ========================================= */
const btnAddTodo = document.getElementById('btn_add_todo');
const inputTodo = document.getElementById('input_todo');
const ulTodo = document.getElementById('ul_todo');
btnAddTodo?.addEventListener('click', () => {
    if (inputTodo.value.trim() === "") {
        alert("Erro: O campo está vazio!");
    } else {
        const novoLi = document.createElement('li');
        novoLi.innerText = inputTodo.value;
        ulTodo.appendChild(novoLi);
        inputTodo.value = "";
    }
});

/* =========================================
   16. DELEGAÇÃO DE EVENTOS
   ========================================= */
ulTodo?.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        e.target.style.textDecoration = "line-through";
    }
});

/* =========================================
   17. FILTRO DE BUSCA EM TEMPO REAL
   ========================================= */
const inputBusca = document.getElementById('input_busca');
inputBusca?.addEventListener('input', () => {
    const termo = inputBusca.value.toLowerCase();
    const nomes = document.querySelectorAll('#lista_nomes li');
    nomes.forEach(nome => {
        const texto = nome.innerText.toLowerCase();
        nome.style.display = texto.includes(termo) ? 'block' : 'none';
    });
});

/* =========================================
   18. MODAL DINÂMICO COMPLETO
   ========================================= */
const modal = document.getElementById('modal_box');
const btnAbrir = document.getElementById('btn_abrir_modal');
const btnFechar = document.getElementById('btn_fechar_modal');

btnAbrir?.addEventListener('click', () => modal.style.display = 'flex');
btnFechar?.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

/* =========================================
   19. VALIDAÇÃO DE SENHA EM TEMPO REAL
   ========================================= */
const inputSenha = document.getElementById('input_senha');
const msgSenha = document.getElementById('msg_senha');
inputSenha?.addEventListener('input', () => {
    if (inputSenha.value.length >= 8) {
        msgSenha.innerText = "Senha forte";
        msgSenha.style.color = "green";
    } else {
        msgSenha.innerText = "Senha fraca";
        msgSenha.style.color = "red";
    }
});

/* =========================================
   20. ACCORDION (SANFONA)
   ========================================= */
const btnsAccordion = document.querySelectorAll('.btn-accordion');
btnsAccordion.forEach(btn => {
    btn.addEventListener('click', () => {
        const conteudo = btn.nextElementSibling;
        conteudo.style.display = (conteudo.style.display === 'block') ? 'none' : 'block';
    });
});