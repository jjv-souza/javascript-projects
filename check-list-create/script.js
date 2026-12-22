const form = document.querySelector("form");
const input = document.getElementById("textoCaixa");
const tarefas = document.getElementById("tarefas");

// Criar tarefa
function criarTarefa(texto, concluido = false) {
  const task = document.createElement("div");
  task.classList.add("task", "pendente");

  const con = document.createElement("button");
  con.classList.add("check", "desativo");

  const icon = document.createElement("i");
  icon.classList.add("fa-solid", "fa-check");

  const text = document.createElement("p");
  text.textContent = texto;

  const ex = document.createElement("button");
  ex.classList.add("ex", "desativo");

  const iex = document.createElement("i");
  iex.classList.add("fa-regular", "fa-trash-can");

  // Montar elementos
  con.appendChild(icon);
  ex.appendChild(iex);

  task.append(con, text, ex);
  tarefas.appendChild(task);

  if (concluido) {
    con.classList.replace("desativo", "ativo");
    task.classList.replace("pendente", "concluida");
    ex.classList.replace("desativo", "ativo");
  }
}

// Botões da Lista
tarefas.addEventListener("click", (e) => {
  const botao = e.target.closest("button");
  if (!botao) return;

  const task = botao.closest(".task");

  if (botao.classList.contains("check")) {
    const excluir = task.querySelector(".ex");

    botao.classList.toggle("ativo");
    botao.classList.toggle("desativo");

    task.classList.toggle("concluida");
    task.classList.toggle("pendente");

    excluir.classList.toggle("desativo");
    excluir.classList.toggle("ativo");
  }

  if (botao.classList.contains("ex")) {
    task.remove();
  }

  salvarTarefas();
});

// Enviar formulário
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const texto = input.value;

  if (!texto.trim()) return;

  criarTarefa(texto);
  input.value = "";

  salvarTarefas();
});

//Salvar a Tarefa
function salvarTarefas() {
  const lista = document.querySelectorAll(".task");
  const resultado = [];

  lista.forEach((task) => {
    resultado.push({
      texto: task.querySelector("p").textContent,
      concluido: task.classList.contains("concluida"),
    });
  });

  localStorage.setItem("resultado", JSON.stringify(resultado));
}

//Carregar Tarefa
function carregarTarefas() {
  const dados = JSON.parse(localStorage.getItem("resultado")) || [];

  dados.forEach((item) => {
    criarTarefa(item.texto, item.concluido);
  });
}

carregarTarefas();
