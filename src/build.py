# Gera www/index.html a partir dos arquivos desta pasta.  Uso: python3 src/build.py
import re, json, base64, os
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
r = lambda f: open(f, encoding='utf8').read()
verses = json.load(open('verses.json', encoding='utf8'))
data = r('data.js') + r('data3.js') + r('data4.js') + r('data5.js')
for ref in set(re.findall(r'"((?:[1-3][A-Z]{2}|[A-Z]{3}) \d+:\d+)"', data)):
    assert ref in verses, 'Versículo faltando em verses.json: ' + ref
font = base64.b64encode(open('fredoka.woff2', 'rb').read()).decode()
html = f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">
<meta name="theme-color" content="#2b6cd6">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icone-192.png">
<link rel="apple-touch-icon" href="icons/icone-192.png">
<title>Aventura na Bíblia</title>
<meta name="claude:search" content="Jogo educativo bíblico para crianças, em português. A criança segue um mapa de fases com histórias da Bíblia e joga minijogos como memória, pega-pega, caça-palavras, palavra secreta e quebra-cabeça de encaixe. Escolhe um bichinho como personagem e compra roupas com moedas ganhas jogando.">
<style>@font-face{{font-family:"Fredoka";font-style:normal;font-weight:300 700;font-display:swap;src:url(data:font/woff2;base64,{font}) format("woff2")}}
{r('style2.css')}</style></head>
<body><div id="app"></div>
<script>const BUILD = '__BUILD__';
{r('data.js')}
{r('data2.js')}
{r('data3.js')}
{r('data4.js')}
{r('avatar.js')}
{r('data5.js')}
const VERSES={json.dumps(verses, ensure_ascii=False)};
{r('scenes.js')}
{r('app2.js')}
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/localhost/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {{}});</script></body></html>'''
os.makedirs('../www', exist_ok=True)
open('../www/index.html', 'w', encoding='utf8').write(html)
print('www/index.html gerado:', len(html) // 1024, 'KB')
