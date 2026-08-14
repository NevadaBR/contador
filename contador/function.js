const mais = document.getElementById("botaomais");
const menos = document.getElementById("botaomenos");
const contador = document.getElementById("contador");
const maisdez = document.getElementById("botaomaisdez");
const menosdez = document.getElementById("botaomenosdez");

let cliques = 0
const botoes = document.querySelectorAll('button.fcontador');
botoes.forEach(function(botao) {
  botao.addEventListener('click', function() {
    cliques++;
    document.getElementById("contadorCliques").textContent = cliques;
    if (cliques === 20){
        alert("Você clicou 20 vezes!");
    }
    });
}); 

let valor = 0;

function atualizarContador() {
    if (valor < 0) {
        valor=0;
    contador.textContent = valor;
    alert("O valor não pode ser negativo. O contador foi resetado para 0.");}
    
    if ( valor > 200) {
    valor=200;
    contador.textContent = valor;
    alert("O valor não pode ser maior que 200. O contador foi ajustado para 200.");}
};

mais.addEventListener("click", function() {
    valor++;
    contador.textContent = valor;
    atualizarContador();
});

menos.addEventListener("click", function() {
    valor--;
    contador.textContent = valor;
    atualizarContador();
});


maisdez.addEventListener("click", function() {
    valor += 10;
    contador.textContent = valor;
    atualizarContador();
});

menosdez.addEventListener("click", function() {
    valor -= 10;
    contador.textContent = valor;
    atualizarContador();
});

const reset = document.getElementById("zerar");
reset.addEventListener("click", function() {
    valor = 0;
    contador.textContent = valor;
    atualizarContador();
});


