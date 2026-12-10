// Gera um par de chaves VAPID para o Web Push — versão em Node.js.
//
// Serve para quem não tem o Deno instalado. Produz exatamente o mesmo formato
// do gerar-chaves.ts (ECDSA P-256 em JWK, exportado pela WebCrypto).
//
// Como usar (Node 18+):
//   node supabase/functions/send-push/gerar-chaves.mjs
//
// O script imprime:
//   1) VAPID_KEYS        → cole em Supabase → Edge Functions → Secrets
//   2) VAPID_SUBJECT     → troque pelo seu e-mail
//   3) VAPID_PUBLIC_KEY  → cole em js/config.js (chave pública, pode ser exposta)

const subtle = globalThis.crypto.subtle;

const ALGO = { name: "ECDSA", namedCurve: "P-256" };

function b64url(bytes) {
  let bin = "";
  for (const b of new Uint8Array(bytes)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

const pair = await subtle.generateKey(ALGO, true, ["sign", "verify"]);

const publicKey = await subtle.exportKey("jwk", pair.publicKey);
const privateKey = await subtle.exportKey("jwk", pair.privateKey);
const raw = await subtle.exportKey("raw", pair.publicKey);

// Chave pública "applicationServerKey": ponto não comprimido (0x04 || X || Y).
const applicationServerKey = b64url(raw);

// Sanidade: a chave privada precisa assinar e a pública verificar.
{
  const msg = new TextEncoder().encode("vapid-check");
  const signAlgo = { name: "ECDSA", hash: "SHA-256" };
  const sig = await subtle.sign(signAlgo, pair.privateKey, msg);
  const ok = await subtle.verify(signAlgo, pair.publicKey, sig, msg);
  if (!ok) throw new Error("falha ao validar o par de chaves");
  if (raw.byteLength !== 65 || new Uint8Array(raw)[0] !== 0x04) {
    throw new Error("chave pública em formato inesperado");
  }
}

// Ordem dos campos igual à saída do @negrel/webpush.
const exported = {
  publicKey: {
    kty: publicKey.kty,
    crv: publicKey.crv,
    alg: "ES256",
    x: publicKey.x,
    y: publicKey.y,
    key_ops: ["verify"],
    ext: true,
  },
  privateKey: {
    kty: privateKey.kty,
    crv: privateKey.crv,
    alg: "ES256",
    x: privateKey.x,
    y: privateKey.y,
    d: privateKey.d,
    key_ops: ["sign"],
    ext: true,
  },
};

console.log("");
console.log("=== 1) Supabase → Edge Functions → Secrets ===");
console.log("VAPID_KEYS=" + JSON.stringify(exported));
console.log("VAPID_SUBJECT=mailto:seu-email@exemplo.com");
console.log("");
console.log("=== 2) js/config.js ===");
console.log('var VAPID_PUBLIC_KEY = "' + applicationServerKey + '";');
console.log("");
