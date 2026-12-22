import { CENARIOS, FRENTES_SEMENTE, SETORES, USOS, derivarObrigacoes, mapaFiscalizacao, validarTarefa } from "../src/lib/fiscalizacao.js";
let semente = 20261222;
const rnd = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
for (let i = 0; i < 2000; i += 1) {
  const perfil = {
    setor: SETORES[Math.floor(rnd() * SETORES.length)].id,
    uso: USOS[Math.floor(rnd() * USOS.length)].id,
    cenario: CENARIOS[Math.floor(rnd() * CENARIOS.length)].id,
    dadosSensiveis: rnd() > 0.5, decideSobrePessoas: rnd() > 0.5,
    atendePublico: rnd() > 0.5, fornecedorExterno: rnd() > 0.5,
  };
  const mapa = mapaFiscalizacao(perfil);
  if (mapa.aindaNaoEhLei !== true) throw new Error("mapa fingiu lei vigente");
  if (perfil.setor !== "telecomunicacoes" && perfil.cenario !== "nao-avanca"
      && mapa.autoridadeConfirmadaNaFonte) throw new Error("autoridade inventada");
  const obs = derivarObrigacoes(perfil, FRENTES_SEMENTE, "2026-12-22");
  if (obs.length !== 6) throw new Error("contagem");
  try { validarTarefa({ titulo: "x".repeat(Math.floor(rnd() * 300)), prazo: "2027-01-20" }); } catch { /* esperado */ }
}
console.log("fuzz OK: 2000 perfis, invariantes mantidas");
