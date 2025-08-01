function aguarde() {
let numeroSecreto = Math.floor(Math.random() * 10) + 1;
console.log(numeroSecreto);

var palpite = prompt("Diga seu palpite: ");

if (palpite == numeroSecreto) {
    alert("Acertou Mizeravi");
} else {
    alert("Errou Mizeravi");
}
}








let numeroSecreto = Math.floor(Math.random() * 10) + 1;
console.log(numeroSecreto);

function jogo() {

    let palpite = document.getElementById("parmito").value;

    let mensagem = document.getElementById("msg");

        if (palpite === "") {
           mensagem.textContent = "Digite um número valido";
           mensagem.style.color = "blue";
            return;
        }

        palpite = parseInt(palpite);

        if (isNaN(palpite)) {
            alert("isso não é um número meu querido!");
            return;
        }

        else if (palpite === numeroSecreto) {
            alert("Acertou Mizeravi!");
        } else if(palpite < numeroSecreto) {
            alert("O número é maior meu chapa!");
        } else {
            alert("O número é menor meu querido!");
        }
    }




//for (inicialização; condição; incremento) {} 

//for (let i = 0; i < 5; i++) { console.log(i); }

function jogo2() {
    class JogoDoNumeroSecreto {
        constructor() {
            this.numeroSecreto = this.gerarNumeroSecreto();
        }
    
        gerarNumeroSecreto() {
            return Math.floor(Math.random() * 10) + 1;
        }
    
        jogar() {
            const palpite = prompt("Diga seu palpite: ");
            if (parseInt(palpite) === this.numeroSecreto) {
                alert("Acertou Mizeravi");
            } else {
                alert("Errou Mizeravi");
            }
        }
    }
    
    // Criando uma instância e executando o jogo
    const jogo = new JogoDoNumeroSecreto();
    jogo.jogar();
    
}