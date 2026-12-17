#!/usr/bin/env bash
# Usado pelo GitHub Actions para montar o jogo e gerar o app Android.
set -euo pipefail
node --version; java -version; echo "ANDROID_HOME=${ANDROID_HOME:-}"
echo "== npm ci"; npm ci
echo "== build"; python3 src/build.py
sed -i "s/__BUILD__/${GITHUB_SHA::7}/g" www/index.html www/sw.js
if curl -sf -o /dev/null https://rodriguesleandro539-prog.github.io/aventura-na-biblia/manifest.webmanifest; then
  # com o site publicado, o app abre a versão mais nova da internet (e usa a cópia guardada sem internet)
  python3 - <<'PY'
import json
c = json.load(open('capacitor.config.json'))
c['server'] = {'url': 'https://rodriguesleandro539-prog.github.io/aventura-na-biblia/', 'errorPath': 'index.html'}
json.dump(c, open('capacitor.config.json', 'w'), ensure_ascii=False, indent=2)
PY
  echo "App vai carregar o site publicado"
fi
echo "== cap sync"; npx cap sync android
yes | "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" --licenses > /dev/null || true
if [ -n "${KEYSTORE_BASE64:-}" ]; then
  echo "$KEYSTORE_BASE64" | base64 -d > "$RUNNER_TEMP/upload.jks"
  export KEYSTORE_PATH="$RUNNER_TEMP/upload.jks"
else
  echo "Sem chave: o .aab sai sem assinatura (veja o README)."
fi
cd android
chmod +x gradlew
echo "== gradle"; ./gradlew assembleDebug bundleRelease --no-daemon --stacktrace
