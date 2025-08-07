function verificar() {
    let data = new Date();
    let ano = data.getFullYear();
    let inputano = document.querySelector('#txtano');
    let res = document.querySelector('#res');
    let img = document.querySelector('#foto');
    let msg = document.querySelector('#msg');

    if (inputano.value.length == 0 || Number(inputano.value) > ano || ano - Number(inputano.value) > 115) {
        alert(`[ERRO] Verifique os dados e tente novamente!`);
    } else {
        let fsex = document.getElementsByName('radsex');
        let idade = ano - Number(inputano.value);
        let genero = '';

        if (fsex[0].checked) {
            genero = 'Homem';
            if (idade >= 0 && idade <= 12) {
                img.src = 'imagens/fotobebehomem.png'
                mensagem.innerHTML = `Detectamos um bebê com ${idade} anos.`;
            } else if (idade >= 13 && idade <18) {
                img.src = 'imagens/fotojovemhomem.png'
                mensagem.innerHTML = `Detectamos um adolescente com ${idade} anos.`;
            } else if (idade >= 18 && idade < 60) {
                img.src = 'imagens/fotoadultohomem.png'
                mensagem.innerHTML = `Detectamos um adulto com ${idade} anos.`;
            } else {
                img.src = 'imagens/fotoidosohomem.png'
                mensagem.innerHTML = `Detectamos um idoso com ${idade} anos.`;
            }
        } else if (fsex[1].checked) {
            genero = 'Mulher';
            if (idade >= 0 && idade <= 12) {
                img.src = 'imagens/fotobebemulher.png'
                mensagem.innerHTML = `Detectamos uma bebê com ${idade} anos.`;
            } else if (idade >= 13 && idade <18) {
                img.src = 'imagens/fotojovemmulher.png'
                mensagem.innerHTML = `Detectamos uma adolescente com ${idade} anos.`;
            } else if (idade >= 18 && idade < 60) {
                img.src = 'imagens/fotoadultomulher.png'
                mensagem.innerHTML = `Detectamos uma adulta com ${idade} anos.`;
            } else {
                img.src = 'imagens/fotoidosomulher.png'
                mensagem.innerHTML = `Detectamos uma idosa com ${idade} anos.`;
            }
        }
        
        res.style.textAlign = 'center';
        //res.innerHTML = `Detectamos ${genero} com ${idade} anos.`;
    }
}