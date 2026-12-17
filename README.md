# Aventura na Bíblia 📖

Jogo educativo bíblico para crianças, 100% gratuito, sem anúncios e sem coletar dados.

- Mapa com 12 fases (histórias da Bíblia), cada uma com 4 desafios
- 11 minijogos: memória, pega-pega, caça-palavras, palavra secreta, ligue os pares, certo ou errado, quiz, ordem da história, monte o versículo, quebra-cabeça de encaixe e livros em ordem
- Personagens bichinhos com roupas compradas com moedas ganhas jogando
- Quebra-cabeça grande com peças ganhas no baú diário
- Área dos responsáveis com limite de tempo de tela

## Como o projeto está organizado

| Pasta | O que tem |
|---|---|
| `src/` | O código do jogo (histórias, jogos, personagens, desenhos) |
| `www/` | O jogo montado (gerado por `python3 src/build.py`) |
| `android/` | O projeto Android (Capacitor) |
| `store/` | Ícone 512×512 e imagem de destaque para a Play Store |
| `docs/privacidade.html` | Política de privacidade (exigida pela Play Store) |

## Baixar o APK de teste

A cada atualização, o GitHub monta o app sozinho (aba **Actions**).
O APK para instalar no celular aparece em **Releases → Versão de teste**.

## Publicar na Play Store (passo a passo)

1. **Conta de desenvolvedor:** crie em https://play.google.com/console (taxa única de US$ 25).
2. **Chave de assinatura (uma vez só):** aba **Actions → "Gerar chave de assinatura" → Run workflow**.
   Baixe o arquivo gerado, guarde `upload.jks` e `SENHAS.txt` num lugar seguro (sem eles não dá para atualizar o app).
   Depois, apague a execução na aba Actions.
3. **Cadastre os segredos:** em **Settings → Secrets and variables → Actions → New repository secret**, crie:
   - `KEYSTORE_BASE64` → conteúdo do arquivo `KEYSTORE_BASE64.txt`
   - `KEYSTORE_PASSWORD`, `KEY_PASSWORD`, `KEY_ALIAS` → valores do `SENHAS.txt`
4. **Gere o pacote assinado:** **Actions → "Gerar app Android" → Run workflow**. Baixe o artefato `pacote-play-store` (arquivo `.aab`).
5. **Política de privacidade:** em **Settings → Pages**, ative o GitHub Pages na pasta `/docs`. O link fica `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/privacidade.html`. Troque o e-mail de contato no arquivo.
6. **Na Play Console:** crie o app, envie o `.aab`, use as imagens da pasta `store/`, marque público-alvo **crianças** e, em **Segurança dos dados**, marque que o app **não coleta nem compartilha dados**.

## Licenças

- Versículos: Bíblia Livre (BLIVRE), CC BY 4.0.
- Fonte Fredoka: SIL Open Font License 1.1.
- Histórias, jogos, personagens e ilustrações: conteúdo original deste projeto.
