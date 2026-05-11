// AUTENTICAÇÃO
let usuarioAtual = localStorage.getItem("usuarioLogado");

// BLOQUEAR ACESSO SEM LOGIN
if (
    usuarioAtual === null ||
    usuarioAtual === undefined ||
    usuarioAtual === ""
) {
    alert("Faça login primeiro");
    window.location.href = "login.html";
}

// CHATS FICTÍCIOS
let chats = JSON.parse(localStorage.getItem("chats")) || [
    [
        { usuario: "sla", nome: "Marcos", texto: "E aíi, mn" },
        { usuario: "sla2", nome: "João", texto: "Fala, tranquilo?" },
        { usuario: "sla3", nome: "Marcos", texto: "Tudo crt" },
        { usuario: "sla4", nome: "João", texto: "bora jogar depois?" },
    ],

    [
        { usuario: "sla", nome: "Maria", texto: "Oiii, amg" },
        { usuario: "sla2", nome: "Julia", texto: "oii, td bem?" },
        { usuario: "sla3", nome: "Maria", texto: "To bem simmm" },
        { usuario: "sla4", nome: "Julia", texto: "Que bom <3" },
    ]
];

// CARREGAR CHAT
function carregarOchat() {

    let sala = document.getElementById("sala").value;
    let div = document.getElementById("mensagem");

    div.innerHTML = "";

    chats[sala].forEach((msg, index) => {

        let classe = msg.usuario === usuarioAtual ? "eu" : "outro";
        let botao = "";

        // botão aparece só nas mensagens do usuário logado
        if (msg.usuario === usuarioAtual) {
            botao = `
                <button class="btn-apagar" onclick="apagarMsg(${sala}, ${index})">
                    🗑
                </button>`;
        }

        div.innerHTML += `
            <div class="${classe}" style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin: 6px 0;
                padding: 8px;
                border-radius: 8px; ">
                <div>
                    <strong>${msg.nome}</strong><br>
                    ${msg.texto}
                </div>

                <div class="btn-area">
                    ${botao}
                </div>
            </div>`;
    });
}

// APAGAR MENSAGEM
function apagarMsg(sala, index) {
    // só apaga mensagem do usuário logado
    if (chats[sala][index].usuario !== usuarioAtual) {
        alert("Você só pode apagar suas mensagens!");
        return;
    }

    chats[sala].splice(index, 1);
    localStorage.setItem("chats", JSON.stringify(chats));
    carregarOchat();
}

// ENVIAR MENSAGEM
function enviar() {

    let sala = document.getElementById("sala").value;
    let msg = document.getElementById("msg").value;

    if (msg.trim() !== "") {
        chats[sala].push({
            usuario: usuarioAtual,
            nome: usuarioAtual,
            texto: msg
        });

        // salva mensagens
        localStorage.setItem("chats", JSON.stringify(chats));

        // limpa input
        document.getElementById("msg").value = "";
        carregarOchat();
    }
}

// SAIR
function sair() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "login.html";
}

// CARREGAR PÁGINA
window.addEventListener("load", function () {
    carregarOchat();
    let input = document.getElementById("msg");

    // enviar apertando Enter
    if (input) {
        input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                enviar();
            }
        });
    }
});