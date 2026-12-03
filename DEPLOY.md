# Implantação na Vercel

Crie dois projetos na Vercel, um para cada repositório. Importe a branch que contém estas alterações.

## Back-end Django

1. Em Add New → Project, importe o repositório do back-end. Escolha Django como Framework Preset e selecione como Root Directory a pasta que contém `manage.py` e `requirements.txt`. Mantenha os comandos de build padrão. A versão Python 3.12 está declarada em `.python-version`.
2. No projeto, em Settings → Environment Variables, mantenha habilitada a opção de exposição automática das variáveis de sistema da Vercel. Cadastre os valores abaixo em Production. Para usar Preview, configure seus próprios valores e autorize as origens exatas.
3. Faça o deploy e confirme que `https://SEU-BACKEND.vercel.app/api/health/` devolve um JSON com status `ok`.

| Nome | Tipo | Valor |
| --- | --- | --- |
| `FIREBASE_CREDENTIALS_JSON` | Secret | Conteúdo inteiro de `firebase-service-account.json`, com as chaves externas e os escapes originais do JSON. |
| `FIREBASE_DATABASE_URL` | Config | `https://gpadsfirebase-default-rtdb.firebaseio.com` |
| `SECRET_KEY` | Secret | Chave aleatória exclusiva do Django. Para gerar com Python, use `python -c "import secrets; print(secrets.token_urlsafe(64))"`. |
| `ALLOWED_HOSTS` | Config | Hostname do back-end, sem protocolo, por exemplo `seu-backend.vercel.app`. Os hostnames informados pelas variáveis de sistema da Vercel também são aceitos. Separe múltiplos valores por espaços. |
| `CORS_ALLOWED_ORIGINS` | Config | Origem HTTPS exata do front, por exemplo `https://seu-front.vercel.app`, sem barra final. Separe múltiplas origens por espaços. |

Cole o JSON no campo **Value** de `FIREBASE_CREDENTIALS_JSON`. O arquivo e `FIREBASE_CREDENTIALS_PATH` ficam no desenvolvimento local. Na Vercel, o Django desativa o modo debug, o admin e as rotas de diagnóstico. Para habilitar as respostas do chatbot, configure `GROQ_API_KEY` como **Secret** no back-end.

## Front-end React e Vite

1. Em Add New → Project, importe o repositório do front-end. Escolha Vite e selecione a pasta onde está `package.json`. Use Node.js 24.x, Install Command `npm ci`, Build Command `npm run build` e Output Directory `dist`.
2. Em Settings → Environment Variables, crie `VITE_API_URL` do tipo Config com a URL HTTPS do back-end, por exemplo `https://seu-backend.vercel.app`, sem `/api` e sem barra final.
3. Faça o deploy. Se o domínio real do front for diferente do inicialmente previsto, atualize `CORS_ALLOWED_ORIGINS` no back-end e faça redeploy dele. Alterações em `VITE_API_URL` também exigem um novo build.
4. No Firebase Console, confirme que o front e a conta de serviço usam o mesmo projeto. Em Authentication → Settings → Authorized domains, inclua o domínio do front quando exigido pelo fluxo de autenticação usado.

## Verificação

Abra o mapa público, entre com um usuário existente e verifique perfil, equipamentos, telemetria, pesquisa de histórico e comparação. Teste o chatbot e as exportações CSV e PDF com um equipamento autorizado. Recarregue uma rota interna e confira no navegador que as chamadas usam a URL HTTPS do back-end. Resumo estatístico, qualidade dos dados e avisos operacionais dependem de rotas de análise que ainda estão fora deste deploy.

- [Django na Vercel](https://vercel.com/changelog/zero-configuration-django-support)
- [Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite)
- [Variáveis de ambiente](https://vercel.com/docs/environment-variables)
