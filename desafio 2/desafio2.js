function validarPromocao() {
    const idade = parseInt(document.getElementById('idade').value);
    const estudante = document.getElementById('estudante').value.toLowerCase();
    const msg = document.getElementById('mensagem');
    
    if (idade > 60 || estudante === 'sim') {
        msg.innerText = "Parabéns! Você ganhou desconto especial!";
        msg.style.color = "green";
    } else {
        msg.innerText = "Você não se enquadra na promoção. Desconto não aplicável.";
        msg.style.color = "blue";
    }
}
