function mudarCena(destino) {
  const texto = document.getElementById("texto");

  if (destino === "porta") {
    texto.textContent = "A porta está trancada... você ouve passos atrás de você.";
    document.getElementById("imagem").src = "porta.jpg";

    document.getElementById("botoes").innerHTML = `
      <button onclick="mudarCena('olhar')">Olhar para trás</button>
      <button onclick="mudarCena('fugir')">Tentar arrombar a porta</button>
    `;
  }

  else if (destino === "escada") {
    texto.textContent = "A escada range... algo se move no andar de cima.";
    document.getElementById("imagem").src = "escada.jpg";

    document.getElementById("botoes").innerHTML = `
      <button onclick="mudarCena('quarto')">Entrar no quarto</button>
      <button onclick="mudarCena('descer')">Descer correndo</button>
    `;
  }

  else if (destino === "olhar") {
    texto.textContent = "Uma criatura aparece atrás de você... FIM 💀";
    document.getElementById("imagem").src = "monstro.jpg";

    document.getElementById("botoes").innerHTML = `
      <button onclick="mudarCena('inicio')">Recomeçar</button>
    `;
  }

  else if (destino === "fugir") {
    texto.textContent = "Você consegue escapar! Mas algo te observa lá fora...";
    document.getElementById("imagem").src = "rua.jpg";

    document.getElementById("botoes").innerHTML = `
      <button onclick="mudarCena('inicio')">Recomeçar</button>
    `;
  }

  else if (destino === "quarto") {
    texto.textContent = "O quarto está vazio... mas o espelho se mexe sozinho.";
    document.getElementById("imagem").src = "quarto.jpg";

    document.getElementById("botoes").innerHTML = `
      <button onclick="mudarCena('espelho')">Tocar no espelho</button>
      <button onclick="mudarCena('fugir')">Sair correndo</button>
    `;
  }

  else if (destino === "espelho") {
    texto.textContent = "Sua imagem sorri… mas você não. FIM 💀";
    document.getElementById("imagem").src = "espelho.jpg";

    document.getElementById("botoes").innerHTML = `
      <button onclick="mudarCena('inicio')">Recomeçar</button>
    `;
  }

  else if (destino === "descer") {
    texto.textContent = "Você tropeça e cai… algo se aproxima. FIM 💀";
    document.getElementById("imagem").src = "escuridão.avif";

    document.getElementById("botoes").innerHTML = `
      <button onclick="mudarCena('inicio')">Recomeçar</button>
    `;
  }

  else if (destino === "inicio") {
    texto.textContent = "Você acorda novamente na casa...";
    document.getElementById("imagem").src = "casa.jpg";

    document.getElementById("botoes").innerHTML = `
      <button onclick="mudarCena('porta')">Ir até a porta</button>
      <button onclick="mudarCena('escada')">Subir a escada</button>
    `;
  }
}