function validar(){
    const idade = document.getElementById('idade').value;
    const nivel = document.getElementById('nivel').value;
    const msg = document.getElementById('mensagem');
    
    if (idade >= 16 && nivel > 5){
        msg.innerText = "Inscrição aceita: Categoria PRO";
        msg.style.color = "green";
    } else if (idade >= 16 && nivel <= 5){
        msg.innerText = "Inscrição aceita: Categoria Iniciante";
        msg.style.color = "blue";
    } else {
        msg.innerText = "Inscrição recusada: Idade mínima 16 anos";
        msg.style.color = "red";
    }
}
