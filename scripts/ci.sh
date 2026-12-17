#!/usr/bin/env bash
# Usado pelo GitHub Actions para montar o jogo e gerar o app Android.
set -euo pipefail
node --version; java -version; echo "ANDROID_HOME=${ANDROID_HOME:-}"
echo "== npm ci"; npm ci
echo "== build"; python3 src/build.py
sed -i "s/__BUILD__/${GITHUB_SHA::7}/g" www/jogo.html www/sw.js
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
