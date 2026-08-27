// Vetor com as palavras do jogo
let palavras = ["computador","teclado","mouse","monitor","internet","programa","arquivo","senha","email","sistema"];

// Vetor com as palavras do jogo
let dicas = [ "Máquina para trabalhar e jogar","Parte usada para digitar","Dispositivo para clicar","Tela do computador","Rede mundial de conexão","Software do computador","Documento salvo no computador","Código de acesso","Mensagens digitais","Conjunto que faz o computador funcionar"];

// Índice que controla qual palavra será usada e em qual posição
let indice = 0;

// Recebe a primeira palavra do vetor
let palavra = palavras[indice];

// Recebe a dica da palavra atual
let dica = dicas[indice];

// Quantidade de tentativas do jogador
let tentativas = 6;

// Conta quantos erros o jogador cometeu
let erros = 0;

// Vetor que guarda a palavra escondida com "_"
let palavraOculta = [];

function fecharModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

// inicia jogo
function iniciar(){

    // Seleciona a palavra atual
    palavra = palavras[indice];

    // Seleciona a dica correspondente
    dica = dicas[indice];

    // Reinicia as tentativas
    tentativas = 6;

    // Esvazia o vetor da palavra oculta
    palavraOculta = [];

    // Mostra a dica na página
    document.getElementById("dica").innerHTML = dica;

    // Mostra o número das tentativas
    document.getElementById("tentativas").innerHTML = tentativas;

    // Zera a quantidade de erros
    erros = 0;

    // Volta a imagem inicial da forca
    document.getElementById("forca").src = "imagens/img-1.png";

    // Reativa todos os botões do teclado
    document.querySelectorAll("#teclado button").forEach(function(botao){
        botao.disabled = false;
    });

    // Percorre todas as letras da palavra
    for(let i = 0; i < palavra.length; i++){
        
        // Coloca "_" em cada posição da palavra
        palavraOculta[i] = "_";
    }
    // Mostra a palavra escondida na tela
    mostrar();
}

// mostra palavra oculta
function mostrar(){

    //Junta os elementos do vetor separados por espaço
    document.getElementById("palavra").innerHTML = palavraOculta.join(" ");
}

// botão clicado pelo jogador
function clicar(botao, letra){

    // Desabilita o botão clicado para não permitir novo uso
    botao.disabled = true;

    // Variável para verificar se acertou alguma letra
    let acertou = false;

    // Percorre todas as letras da palavra
    for(let i = 0; i < palavra.length; i++){

        // Verifica se a letra clicada é igual à letra da palavra
        if(palavra[i] == letra){

            // Coloca a letra na posição correta
            palavraOculta[i] = letra;

            // Marca que houve um acerto
            acertou = true;
        }
    }
    // Atualiza a palavra mostrada na tela
    mostrar();

    // Se não acertou nenhuma letra
    if(!acertou){

    // Diminui uma tentativa
    tentativas--;

     // Soma um erro
    erros++;

    // Atualiza o número de tentativas na tela
    document.getElementById("tentativas").innerHTML = tentativas;

    // Troca a imagem da forca conforme os erros
    document.getElementById("forca").src =
        "imagens/img-" + (erros + 1) + ".png";
    }

    // perdeu

    // Verifica se acabaram as tentativas
    if(tentativas == 0){

        // Mostra mensagem de derrota
        alert("Você perdeu! Tente Novamente ");

        // Reinicia o jogo
        iniciar();
    }

    // ganhou
    // Verifica se toda a palavra foi descoberta
    if(palavraOculta.join("") == palavra){

        // Mostra mensagem de vitória
        alert("Acertou! A palavra é:"+palavra);

        // Passa para a próxima palavra
        indice++;

        // Se ainda existem palavras
        if(indice < palavras.length){

            // Inicia a próxima rodada
            iniciar();

        // Se terminou todas as palavras
        } else {
            // Mostra mensagem de fim de jogo
            alert("Fim do jogo!");
        }
    }

}
// Inicia o jogo quando a página é carregada
iniciar();