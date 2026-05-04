const botaoEsquerdo = document.querySelector('.botao-esquerdo')
const botaoDireito = document.querySelector('.botao-direito')
const numeroPagina = document.querySelector('.numeroPagina')
const saibaMais = document.querySelector('.saiba-mais')
const imgBotaoEsquerdo = document.querySelector('.img-botao-esquerdo')
const imgBotaoDireito = document.querySelector('.img-botao-direito')
const body = document.querySelector('.body')

console.log(botaoEsquerdo)
console.log(botaoDireito)
console.log(numeroPagina)
console.log(saibaMais)
console.log(imgBotaoDireito)
console.log(imgBotaoEsquerdo)
console.log(body)



botaoDireito.addEventListener('click', () => {
    console.log(numeroPagina.innerHTML)
    if (numeroPagina.innerHTML < 4) {
        numeroPagina.innerHTML = Number(numeroPagina.innerHTML) + 1
    }
    if (numeroPagina.innerHTML >= 2) {
        botaoEsquerdo.disabled = false
    }
    if (numeroPagina.innerHTML == 4) {
        botaoDireito.disabled = true
    }
    mudarImagemBotao()
    mudarImagemFundo()
})

botaoEsquerdo.addEventListener('click', () => {
    console.log(numeroPagina.innerHTML)
    if (numeroPagina.innerHTML > 1) {
        numeroPagina.innerHTML = numeroPagina.innerHTML - 1
    }
    if (numeroPagina.innerHTML == 1) {
        botaoEsquerdo.disabled = true
    }
    if (numeroPagina.innerHTML < 4) {
        botaoDireito.disabled = false
    }
    mudarImagemBotao()
    mudarImagemFundo()
})


function mudarImagemBotao() {
    if (botaoEsquerdo.disabled === true) {
        imgBotaoEsquerdo.attributes[1].nodeValue = "./src/img/seta esquerda disabled.png"
    } else if (botaoEsquerdo.disabled === false) {
        imgBotaoEsquerdo.attributes[1].nodeValue = "./src/img/seta esquerda.png"
    }
    if (botaoDireito.disabled === true) {
        imgBotaoDireito.attributes[1].nodeValue = "./src/img/seta direita disabled.png"
    } else if (botaoDireito.disabled === false) {
        imgBotaoDireito.attributes[1].nodeValue = "./src/img/seta direita.png"
    }
}

function mudarImagemFundo() {
    if (Number(numeroPagina.innerHTML) == 1){
        body.classList.remove("imagem2")
        body.classList.add("imagem1")
        saibaMais.classList.remove("green")
        saibaMais.classList.add("red")
    } else 
    if (Number(numeroPagina.innerHTML) == 2) {
        body.classList.remove("imagem1")
        body.classList.remove("imagem3")
        body.classList.add("imagem2")
        saibaMais.classList.remove("red")
        saibaMais.classList.remove("orange")
        saibaMais.classList.add("green")
    } else
    if (Number(numeroPagina.innerHTML) == 3) {
        body.classList.remove("imagem2")
        body.classList.remove("imagem4")
        body.classList.add("imagem3")
        saibaMais.classList.remove("green")
        saibaMais.classList.remove("blue")
        saibaMais.classList.add("orange")
    } else
    if (Number(numeroPagina.innerHTML) == 4) {
        body.classList.remove("imagem3")
        body.classList.add("imagem4")
        saibaMais.classList.remove("orange")
        saibaMais.classList.add("blue")
    }
}

