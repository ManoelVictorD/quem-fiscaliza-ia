import { FONTE } from "../src/lib/fiscalizacao.js";
const hoje = new Date().toISOString().slice(0, 10);
console.log(`fonte registrada em ${FONTE.registradoEm}, validade ate ${FONTE.validadeAte}, hoje ${hoje}`);
if (hoje > FONTE.validadeAte) { console.error("FONTE VENCIDA: revisar a tramitacao do PL 2.338/2023"); process.exit(1); }
console.log("frescor OK");
