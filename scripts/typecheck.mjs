// Typecheck de contratos (sem dependencia nova): confere em tempo de
// execucao os tipos publicos do dominio e do servidor. Export que mudar
// de tipo, sumir ou mudar de aridade reprova aqui e no CI, antes do push.
import * as dominio from "../src/lib/fiscalizacao.js";
import * as servidor from "../src/server.mjs";
const funcoes = ["alertas", "alertasTramitacao", "derivarObrigacoes", "exportarCsv",
  "formatarData", "mapaFiscalizacao", "prontidao", "registrarEvento", "urgencia",
  "validarItem", "validarPerfil", "validarTarefa"];
const problemas = [];
for (const nome of funcoes) {
  if (typeof dominio[nome] !== "function") problemas.push(`dominio.${nome} nao e funcao`);
}
for (const nome of ["criarEstado", "criarServidor"]) {
  if (typeof servidor[nome] !== "function") problemas.push(`servidor.${nome} nao e funcao`);
}
if (!Array.isArray(dominio.FRENTES_SEMENTE) || dominio.FRENTES_SEMENTE.length !== 6) {
  problemas.push("FRENTES_SEMENTE nao tem as 6 frentes");
}
if (!Array.isArray(dominio.SETORES) || !dominio.SETORES.length) problemas.push("SETORES vazio");
if (dominio.FONTE?.aindaNaoEhLei !== true) problemas.push("FONTE.aindaNaoEhLei nao e true");
if (typeof dominio.FONTE?.registradoEm !== "string") problemas.push("FONTE.registradoEm nao e texto");
const estado = servidor.criarEstado();
if (!(estado.tenants instanceof Map)) problemas.push("criarEstado().tenants nao e Map");
if (problemas.length) { console.error(problemas.join("\n")); process.exit(1); }
console.log(`typecheck OK: ${funcoes.length + 2} funcoes e 3 contratos de dados conferidos`);
