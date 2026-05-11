//PAG DE LOGIN
if (
    window.location.pathname.includes("chat.html")
) {

    let usuario = localStorage.getItem("usuarioLogado");

    if (!usuario) {
        alert("Faça login primeiro");
        window.location.href = "index.html";
    }
}

function entrar() {

    let u = document.getElementById("usuario").value.trim();
    let s = document.getElementById("senha").value.trim();

    let usuarios = [
        { user: "mimmarcelo", pass: "Teste123" },
        { user: "Ariel", pass: "123" },
        { user: "Isaac", pass: "123" },
        { user: "Myllena", pass: "123" },
        { user: "Ayslla", pass: "123" }

    ]

    let encontrado = usuarios.find(x => x.user === u && x.pass === s)

    if (encontrado) {
        localStorage.setItem("usuarioLogado", u);
        window.location.href = "chat.html";
        carregarOchat();
    } else {
        alert("Usuário ou senha inválidos!")
    }
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {

        let usuario = document.getElementById("usuario");
        let senha = document.getElementById("senha");

        if (document.activeElement === usuario || document.activeElement === senha) {
            entrar();
        }
    }
});
