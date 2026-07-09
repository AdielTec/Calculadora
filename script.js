
let visor = document.getElementById('display');
// adiciona um número ou operação escolhida
function adicionar(valor) {
  if (visor.innerText === '0' || visor.innerText === 'Erro') {
    visor.innerText = valor; 
  } else {
    visor.innerText += valor;
  }
}
// o if e else é responsável pela exibição do valor no display exemplo: inicialmente o visor de toda calculadora começa com zero, quando escolhemos um número ele substitui o valor inical. 
// função limpar, quando uma operação for finalizada é essa tecla que usamos para apagar o que está sendo exposto no visor.
function limpar() {
  visor.innerText = '0';
}

function calcular() {
  try {
    visor.innerText = eval(visor.innerText);
  } catch {
    visor.innerText = 'Inválido -_-';
  }
}
// calcula a expressão matemática inserida na calculadora.
// usa-se eval para a solução do problema (try), e caso a expressão matemática for inválida temos o catch para mostrar "inválido -_-" no visor.
function porcentagem() {
  try {
    let texto = visor.innerText;
    let regex = /([0-9.]+)(?!.*[0-9.])/; 
    let match = texto.match(regex);
    if (match) {
      let numero = parseFloat(match[0]);
      let convertido = numero / 100;
      visor.innerText = texto.replace(regex, convertido);
    }
  } catch {
    visor.innerText = 'Inválido -_-';
  }
// converte o número em porcentagem e realiza a operação.
}
