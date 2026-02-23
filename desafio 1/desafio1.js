function validarSenha() {
    const senha1 = document.getElementById('senha1').value;
    const senha2 = document.getElementById('senha2').value;
    const msg = document.getElementById('mensagem');
    
    if (senha1 === senha2 && senha1.length >= 8) {
        msg.innerText = "Senhas válidas e correspondem!";
        msg.style.color = "green";
    } else if (senha1 !== senha2) {
        msg.innerText = "Erro: As senhas não correspondem!";
        msg.style.color = "red";
    } else if (senha1.length < 8) {
        msg.innerText = "Erro: A senha deve ter no mínimo 8 caracteres!";
        msg.style.color = "red";
    }
}
