const textoAtivador = document.getElementById('texto-clicavel');
const telaGigante = document.getElementById('tela-gigante');
const botaoFechar = document.getElementById('botao-fechar');

textoAtivador.addEventListener('click', () => {
  telaGigante.classList.add('visivel');
});

botaoFechar.addEventListener('click', () => {
  telaGigante.classList.remove('visivel');
});