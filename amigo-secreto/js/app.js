let amigos = [];

function adicionar() {
  let amigo = document.getElementById("nome-amigo");
  let nomeAmigo = amigo.value.trim();
  let elementoErro = document.getElementById("mensagem-erro");

  if (nomeAmigo === "") {
    elementoErro.textContent = "Por favor, digite um nome válido!";
    return;
  }
  elementoErro.textContent = "";

  amigos.push(nomeAmigo);
  amigo.value = "";

  let lista = document.getElementById("lista-amigos");
  lista.textContent = amigos.join(", ");
}

function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function sortear() {
  let elementoErro = document.getElementById("mensagem-erro");

  if (amigos.length < 3) {
    elementoErro.textContent =
      "Por favor, adicione pelo menos 3 amigos para realizar o sorteio!";
    return;
  }
  elementoErro.textContent = "";

  let listaSorteio = document.getElementById("lista-sorteio");
  listaSorteio.innerHTML = "";

  let amigosEmbaralhados = [...amigos];

  let sorteioValido = false;
  while (!sorteioValido) {
    embaralhar(amigosEmbaralhados);
    sorteioValido = true;

    for (let i = 0; i < amigos.length; i++) {
      if (amigos[i] === amigosEmbaralhados[i]) {
        sorteioValido = false;
        break;
      }
    }
  }

  for (let i = 0; i < amigos.length; i++) {
    listaSorteio.innerHTML += `${amigos[i]} → ${amigosEmbaralhados[i]}<br>`;
  }
}

function reiniciar() {
  amigos = [];
  document.getElementById("lista-amigos").textContent = "";
  document.getElementById("lista-sorteio").innerHTML = "";
  document.getElementById("mensagem-erro").textContent = "";
}
