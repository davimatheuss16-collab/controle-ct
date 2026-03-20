function verificarLogin() {
  const senha = document.getElementById("senha").value;

  if (senha === "2025") { // você pode trocar essa senha
    document.getElementById("login").style.display = "none";
    document.getElementById("sistema").style.display = "block";
  } else {
    alert("Senha incorreta!");
  }
}

let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

function salvar() {
  localStorage.setItem("alunos", JSON.stringify(alunos));
}

function adicionarAluno() {
  const nomeInput = document.getElementById("nome");
  const dataInput = document.getElementById("dataPagamento");
  const valorInput = document.getElementById("valor");

  const nome = nomeInput.value.trim();
  const data = dataInput.value;
  let valor = parseFloat(valorInput.value);

  if (nome === "") {
    alert("Digite um nome!");
    return;
  }

  // Valor padrão = 60
  if (isNaN(valor)) {
    valor = 60;
  }

  alunos.push({
    nome: nome,
    valor: valor,
    pago: data ? true : false,
    dataPagamento: data ? new Date(data).toISOString() : null
  });

  nomeInput.value = "";
  dataInput.value = "";
  valorInput.value = "";

  salvar();
  renderizar();
}

function atualizarPagamento(index) {
  const dataInput = document.getElementById("dataPagamento");
  const valorInput = document.getElementById("valor");

  const data = dataInput.value;
  let valor = parseFloat(valorInput.value);

  if (isNaN(valor)) {
    valor = 60;
  }

  alunos[index].pago = true;
  alunos[index].valor = valor;
  alunos[index].dataPagamento = data
    ? new Date(data).toISOString()
    : new Date().toISOString();

  dataInput.value = "";
  valorInput.value = "";

  salvar();
  renderizar();
}

function removerAluno(index) {
  if (confirm("Remover aluno?")) {
    alunos.splice(index, 1);
    salvar();
    renderizar();
  }
}

function verificarInadimplente(aluno) {
  if (!aluno.dataPagamento) return true;

  const hoje = new Date();
  const dataPagamento = new Date(aluno.dataPagamento);

  const dias = (hoje - dataPagamento) / (1000 * 60 * 60 * 24);

  return dias > 30;
}

function formatarData(dataISO) {
  const data = new Date(dataISO);
  return data.toLocaleDateString("pt-BR");
}

function renderizar() {
  const lista = document.getElementById("lista");
  const totalEl = document.getElementById("total");

  lista.innerHTML = "";

  let total = 0;

  alunos.forEach((aluno, index) => {
    const div = document.createElement("div");
    div.classList.add("aluno");

    const inadimplente = verificarInadimplente(aluno);

    if (aluno.pago && !inadimplente) {
      total += aluno.valor;
    }

    let status = "";
    let classe = "";

    if (aluno.pago && !inadimplente) {
      status = "Pago ✅";
      classe = "pago";
    } else if (inadimplente) {
      status = "Inadimplente ⚠️";
      classe = "nao-pago";
    } else {
      status = "Não Pago ❌";
      classe = "nao-pago";
    }

    const dataTexto = aluno.dataPagamento
      ? `<p>Pagamento: ${formatarData(aluno.dataPagamento)}</p>`
      : `<p>Sem pagamento</p>`;

    div.innerHTML = `
      <h3>${aluno.nome}</h3>
      <p>Valor pago: R$ ${aluno.valor}</p>
      ${dataTexto}

      <button class="${classe}">
        ${status}
      </button>

      <br>

      <button onclick="atualizarPagamento(${index})">
        🔄 Atualizar Pagamento
      </button>

      <br>

      <button class="remover" onclick="removerAluno(${index})">
        Remover
      </button>
    `;

    lista.appendChild(div);
  });

  totalEl.innerText = "Total arrecadado: R$ " + total.toFixed(2);
}

renderizar();