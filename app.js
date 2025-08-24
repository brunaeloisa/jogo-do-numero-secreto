const botaoChutar = document.getElementById('chutar');
const botaoReiniciar = document.getElementById('reiniciar');
const numeroMaximo = 100;
let listaDeNumerosSorteados = [];
let numeroSecreto;
let numTentativas;

iniciarJogo();

function iniciarJogo() {  
  numeroSecreto = gerarNumeroAleatorio();
  numTentativas = 1;

  exibirTextoNaTela('h1', 'Jogo do Número Secreto');
  exibirTextoNaTela('p', `Escolha um número entre 1 e ${numeroMaximo}`);

  desativarBotao(botaoReiniciar, iniciarJogo);
  ativarBotao(botaoChutar, verificarChute);
  limparCampo();
}

function desativarBotao(button, onClickFunc) {
  button.disabled = true;
  button.style.cursor = 'default';
  button.removeEventListener('click', onClickFunc);
}

function ativarBotao(button, onClickFunc) {
  button.disabled = false;
  button.style.cursor = 'pointer';
  button.addEventListener('click', onClickFunc);
}

function exibirTextoNaTela(tag, text) {
  document.querySelector(tag).innerText = text;
  
  if ('speechSynthesis' in window) {
    let utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR'; 
    utterance.rate = 1.5; 
    window.speechSynthesis.speak(utterance); 
  } else {
    console.log('Web Speech API não suportada neste navegador.');
  }
}

function verificarChute() {
  const chute = document.querySelector('input').value;
  if (chute == '') return;

  if (chute == numeroSecreto) {
    const s = numTentativas > 1 ? 's' : '';
    const mensagem = `Você descobriu o número secreto com ${numTentativas} tentativa${s}!`;

    exibirTextoNaTela('h1', 'Acertou!');
    exibirTextoNaTela('p', mensagem);
    
    ativarBotao(botaoReiniciar, iniciarJogo);
    desativarBotao(botaoChutar, verificarChute);
  } else {
    const maiorOuMenor = numeroSecreto > chute ? 'maior' : 'menor';
    const mensagem = `O número secreto é ${maiorOuMenor} que ${chute}`;

    exibirTextoNaTela('p', mensagem);
    limparCampo();

    numTentativas++;
  }
}

function limparCampo() {
  document.querySelector('input').value = '';
}

function gerarNumeroAleatorio() {
  const numeroSorteado = parseInt(Math.random() * numeroMaximo + 1);

  if (listaDeNumerosSorteados.length == numeroMaximo) {
    listaDeNumerosSorteados = [];
  }
  
  if (listaDeNumerosSorteados.includes(numeroSorteado)) {
    return gerarNumeroAleatorio();
  } else {
    listaDeNumerosSorteados.push(numeroSorteado);
    return numeroSorteado;
  }
}