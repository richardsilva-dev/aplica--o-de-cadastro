// Selecionar elementos
const form = document.getElementById("cadastro-form");
const nome = document.getElementById("nome");
const cep = document.getElementById("cep");
const rua = document.getElementById("rua");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const estado = document.getElementById("estado");

// Função para buscar CEP na API ViaCEP
async function buscarCEP(cepDigitado) {
  try {
    const response = await fetch(https://viacep.com.br/ws/${cepDigitado}/json/);
    const data = await response.json();

    if (data.erro) {
      alert("CEP não encontrado!");
      return;
    }

    // Preenche os campos
    rua.value = data.logradouro;
    bairro.value = data.bairro;
    cidade.value = data.localidade;
    estado.value = data.uf;

    salvarNoStorage(); // já salva no localStorage
  } catch (error) {
    console.error("Erro ao buscar CEP:", error);
  }
}

// Evento ao sair do campo CEP
cep.addEventListener("blur", () => {
  const cepDigitado = cep.value.replace(/\D/g, ""); // remove caracteres não numéricos
  if (cepDigitado.length === 8) {
    buscarCEP(cepDigitado);
  } else {
    alert("Digite um CEP válido com 8 números!");
  }
});

// Salvar dados no localStorage
function salvarNoStorage() {
  const dados = {
    nome: nome.value,
    cep: cep.value,
    rua: rua.value,
    bairro: bairro.value,
    cidade: cidade.value,
    estado: estado.value
  };
  localStorage.setItem("formCadastro", JSON.stringify(dados));
}

// Restaurar dados ao carregar a página
function restaurarDoStorage() {
  const dadosSalvos = localStorage.getItem("formCadastro");
  if (dadosSalvos) {
    const dados = JSON.parse(dadosSalvos);
    nome.value = dados.nome || "";
    cep.value = dados.cep || "";
    rua.value = dados.rua || "";
    bairro.value = dados.bairro || "";
    cidade.value = dados.cidade || "";
    estado.value = dados.estado || "";
  }
}

// Salvar ao enviar o formulário
form.addEventListener("submit", (e) => {
  e.preventDefault();
  salvarNoStorage();
  alert("Dados salvos com sucesso!");
});

// Restaurar ao carregar
document.addEventListener("DOMContentLoaded", restaurarDoStorage);