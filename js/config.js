/* ===== CONFIGURAÇÃO: dados do seu projeto Supabase =====
   Use somente a chave pública (anon / publishable). Nunca a service_role. */
var SUPABASE_URL = "https://xapteyatswdtmuuzqbiu.supabase.co";
var SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhhcHRleWF0c3dkdG11dXpxYml1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4NTQ5MjAsImV4cCI6MjEwODQzMDkyMH0.oatdBHokY_RGdLssZv75xho6gPXQpl8v4SvVbxTM7O8";

/* ===== URL PÚBLICA DO APP (usada no link de recuperação de senha) =====
   Coloque aqui o endereço definitivo do site, com https e barra no final.
   Exemplo: var APP_URL = "https://agendaprox.netlify.app/";

   - Deixe vazio ("") para o app usar automaticamente o endereço da página
     (funciona quando o site é aberto por http/https, ex.: hospedagem).
   - Preencha sempre que o app puder ser aberto por file:// ou por localhost,
     senão o link enviado no e-mail pode apontar para o lugar errado.
   - Este endereço também precisa estar cadastrado no Supabase em
     Authentication → URL Configuration (Site URL e Redirect URLs).
     Veja o passo a passo em docs/RECUPERACAO-SENHA.md. */
var APP_URL = "https://agendaprox.netlify.app/";

/* ===== WEB PUSH (VAPID) =====
   Chave PÚBLICA gerada por supabase/functions/send-push/gerar-chaves.ts.
   Pode ficar exposta no frontend; a chave privada fica só nos Secrets do Supabase.
   Deixe vazia ("") enquanto o push não estiver configurado: o app continua
   funcionando e os lembretes locais (com o site aberto) seguem ativos. */
var VAPID_PUBLIC_KEY =
  "BKie7ZVZA9SWhl7DNHCQtbHLxXqPrzRQvBcSZ7u5Ty0UvyiZMONU4H3NRJYrF5I9xvs9lEdEFAZYgI3RF4KrkqI";
/* ======================================================== */
