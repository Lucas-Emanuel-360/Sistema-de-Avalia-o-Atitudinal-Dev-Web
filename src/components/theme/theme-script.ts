/**
 * Roda no <head> antes da primeira pintura, para a página já nascer no tema certo
 * (sem o "flash" do tema claro antes do escuro). Precedência: escolha salva > preferência do sistema.
 */
export const themeScript = `(function () {
  try {
    var saved = localStorage.getItem("theme");
    var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  } catch (e) {
    document.documentElement.dataset.theme = "light";
  }
})();`;
