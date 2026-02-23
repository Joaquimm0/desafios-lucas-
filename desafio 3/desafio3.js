function validarBouncer() {
    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const msg = document.getElementById('mensagem');
    
    if ((nome === '' || nome === null) || !Number.isInteger(idade)) {
        msg.innerText = "Erro: Nome não pode estar vazio ou idade não é válida!";
        msg.style.color = "red";
    } else if (idade < 18) {
        msg.innerText = "Acesso negado: Você deve ter 18 anos ou mais!";
        msg.style.color = "red";
    } else {
        msg.innerText = "Bem-vindo, " + nome + "! Entrada permitida!";
        msg.style.color = "green";
    }
}
