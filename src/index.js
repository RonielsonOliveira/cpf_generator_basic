import GeraCPF from "./modules/GeraCPF";
import "./assets/css/style.css";
const gera = new GeraCPF();
const cpfGerado = document.querySelector(".cpf-gerado");
const botao = document.querySelector(".btn-gerar");

function gerarCpf() {
  cpfGerado.innerHTML = gera.geraNovoCpf();
}
gerarCpf();

botao.addEventListener("click", gerarCpf);
