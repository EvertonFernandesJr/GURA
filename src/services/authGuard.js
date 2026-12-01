// ==========================================================
// PROTEÇÃO DAS PÁGINAS INTERNAS
// ==========================================================
import { getSession, logout } from "./authService.js";

const raiz = document.documentElement;

function irParaLogin() {
  logout();
  // replace: o botão "Voltar" não retorna para a página protegida
  window.location.replace("login.html");
}

async function verificarSessao() {
  raiz.classList.add("verificando-sessao");

  try {
    const sessao = await getSession(); // confere assinatura e validade do token
    if (!sessao) {
      irParaLogin();
      return;
    }
    raiz.classList.remove("verificando-sessao");
  } catch {
    irParaLogin();
  }
}

verificarSessao();

// Depois de clicar em "Sair", o botão "Voltar" do navegador pode
// mostrar a página guardada em cache. Nesse caso, confere de novo.
window.addEventListener("pageshow", (evento) => {
  if (evento.persisted) verificarSessao();
});