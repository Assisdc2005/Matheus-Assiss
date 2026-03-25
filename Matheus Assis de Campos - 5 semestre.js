const chatBox = document.getElementById("chat-box");

function adicionarMensagem(texto, classe) {
    const msg = document.createElement("div");
    msg.classList.add("message", classe);

    msg.innerText = texto;

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function enviarMensagem() {
    const input = document.getElementById("mensagem");
    const texto = input.value.trim();

    if (!texto) return;

    adicionarMensagem(texto, "user");
    input.value = "";

    fetch("http://127.0.0.1:5000/mensagem", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            mensagem: texto
        })
    })
    .then(res => res.json())
    .then(data => {
        adicionarMensagem(data.resposta, "bot");
    })
    .catch(err => {
        console.error("Erro:", err);
    });
}

// enviar com ENTER
document.getElementById("mensagem").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        enviarMensagem();
    }
});A