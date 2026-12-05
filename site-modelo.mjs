// Modelo do manual de marca (brand.noravis.pt) e do llms.txt. Usado por gerar.mjs.
const e = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const nomeVariante = { claro: 'Fundo claro', escuro: 'Fundo escuro', preto: 'Uma cor, preto', branco: 'Uma cor, branco' }

export function manual({ brand, catalogo, C }) {
  const produtos = Object.entries(catalogo.produtos)
  const variante = (titulo, entrada, nome) => `<figure class="peca ${nome === 'escuro' || nome === 'branco' ? 'noite' : ''}">
<div class="arte"><img src="${entrada.svg}" alt="${e(titulo)} — ${e(nomeVariante[nome])}"></div>
<figcaption><span>${e(nomeVariante[nome])}</span><span class="baixar"><a href="${entrada.svg}" download>SVG</a><a href="${entrada.png}" download>PNG</a></span></figcaption></figure>`
  const cor = ([chave, v]) => `<div class="cor"><span class="amostra" style="background:${v.hex}${v.hex === '#FFFFFF' ? ';box-shadow:inset 0 0 0 1px ' + C.linha : ''}"></span><div><strong>${e(chave)}</strong><code>${v.hex}</code><p>${e(v.uso)}</p></div></div>`
  return `<!doctype html>
<html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Marca NORAVIS — manual v${e(brand.versao)}</title>
<meta name="description" content="Logótipos, cores, tipografia e regras da marca NORAVIS e dos seus produtos.">
<link rel="icon" href="marca/icone.svg" type="image/svg+xml"><link rel="icon" href="marca/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="marca/icone-180.png">
<link rel="alternate" type="application/json" href="brand.json" title="Marca em JSON">
<style>
@font-face{font-family:Inter;src:url(tipografia/Inter-Medium.ttf);font-weight:100 900}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:Inter,${brand.tipografia.principal.alternativas};color:${C.tinta};background:${C.branco};line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:${C.azul}}code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.85em}
header.topo{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:28px;padding:14px clamp(20px,4vw,48px);background:rgb(255 255 255/.92);backdrop-filter:blur(10px);border-bottom:1px solid ${C.linha}}
header.topo img{height:28px;display:block}header.topo nav{display:flex;gap:20px;flex-wrap:wrap;font-size:14px}header.topo nav a{color:${C.texto};text-decoration:none}header.topo nav a:hover{color:${C.azul}}
.capa{background:${C.noite};color:${C.branco};padding:clamp(56px,9vw,120px) clamp(20px,4vw,48px)}
.capa img{height:clamp(56px,8vw,96px);display:block;margin-bottom:40px}.capa h1{font-size:clamp(34px,5vw,56px);line-height:1.1;letter-spacing:-.02em;margin:0 0 14px;max-width:16ch}.capa p{color:#C7CDF8;font-size:18px;max-width:56ch;margin:0}
main{padding:0 clamp(20px,4vw,48px)}section{padding:72px 0;border-bottom:1px solid ${C.linha};max-width:1200px;margin:auto}
h2{font-size:30px;letter-spacing:-.01em;margin:0 0 8px}h3{font-size:19px;margin:36px 0 12px}.intro{color:${C.texto};max-width:68ch;margin:0 0 28px}
.grelha{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}
.peca{margin:0;border:1px solid ${C.linha};border-radius:16px;overflow:hidden;background:${C.branco}}.peca.noite{background:${C.noite};border-color:${C.noite}}
.arte{height:180px;display:flex;align-items:center;justify-content:center;padding:28px}.arte img{max-width:100%;max-height:100%}
.peca figcaption{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-top:1px solid ${C.linha};font-size:13px;color:${C.suave};background:${C.branco}}
.baixar a{margin-left:12px;font-weight:600;text-decoration:none}
.cores{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}.cor{display:flex;gap:14px}.amostra{flex:none;width:64px;height:64px;border-radius:12px}.cor strong{display:block}.cor code{color:${C.suave}}.cor p{margin:4px 0 0;font-size:14px;color:${C.texto}}
.tipo{border:1px solid ${C.linha};border-radius:16px;padding:28px}.tipo .grande{font-size:48px;line-height:1.1;letter-spacing:-.02em;margin:0 0 8px}
.lista{padding-left:20px;color:${C.texto}}.lista li{margin:6px 0}
.nao{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}.nao div{border:1px solid #FECDCA;background:#FFFBFA;border-radius:12px;padding:14px 16px;font-size:14px;color:#912018}
.icones{display:flex;gap:24px;align-items:flex-end;flex-wrap:wrap}.icones figure{margin:0;text-align:center;font-size:12px;color:${C.suave}}
pre{background:${C.noite};color:#E4E7EC;border-radius:12px;padding:18px 20px;overflow:auto;font-size:13px;line-height:1.6}
footer{padding:40px clamp(20px,4vw,48px);color:${C.suave};font-size:13px}
@media(max-width:700px){header.topo nav{display:none}}
</style></head><body>
<header class="topo"><a href="#"><img src="marca/noravis-claro.svg" alt="NORAVIS"></a><nav><a href="#logotipos">Logótipos</a><a href="#icone">Ícone</a><a href="#cores">Cores</a><a href="#tipografia">Tipografia</a><a href="#escrita">Escrita</a><a href="#regras">Regras</a><a href="#programadores">Programadores</a></nav></header>
<div class="capa"><img src="marca/noravis-escuro.svg" alt="NORAVIS"><h1>Manual da marca NORAVIS</h1><p>${e(brand.empresa.assinatura)} Tudo o que é preciso para usar a marca e os produtos NORAVIS de forma consistente. Versão ${e(brand.versao)}.</p></div>
<main>
<section id="logotipos"><h2>Logótipos</h2><p class="intro">${e(brand.logotipo.regra)} ${e(brand.logotipo.areaDeProtecao)} Tamanho mínimo: ${e(brand.logotipo.tamanhoMinimo.ecra)} no ecrã, ${e(brand.logotipo.tamanhoMinimo.impressao)} impresso.</p>
<h3>NORAVIS</h3><div class="grelha">${Object.entries(catalogo.marca.logotipo).map(([n, f]) => variante('NORAVIS', f, n)).join('')}</div>
${produtos.map(([, p]) => `<h3>${e(p.nome)}</h3><div class="grelha">${Object.entries(p.logotipo).map(([n, f]) => variante(p.nome, f, n)).join('')}</div>`).join('')}
</section>
<section id="icone"><h2>Símbolo e ícone</h2><p class="intro">O ícone é o mesmo em todas as aplicações: o símbolo branco num quadrado azul de cantos arredondados. O produto distingue-se pelo nome (título do separador, nome da aplicação).</p>
<div class="icones"><figure><img src="marca/icone.svg" width="128" height="128" alt="Ícone NORAVIS"><br>128</figure><figure><img src="marca/icone.svg" width="64" height="64" alt=""><br>64</figure><figure><img src="marca/icone.svg" width="32" height="32" alt=""><br>32</figure><figure><img src="marca/icone.svg" width="16" height="16" alt=""><br>16</figure>
<figure><img src="marca/simbolo-azul.svg" height="96" alt="Símbolo azul"><br>Símbolo</figure></div>
<p class="baixar" style="margin-top:20px"><a href="marca/icone.svg" download>icone.svg</a><a href="marca/favicon.ico" download>favicon.ico</a><a href="marca/icone-180.png" download>180 px</a><a href="marca/icone-192.png" download>192 px</a><a href="marca/icone-512.png" download>512 px</a><a href="marca/simbolo-azul.svg" download>Símbolo azul</a><a href="marca/simbolo-preto.svg" download>Símbolo preto</a><a href="marca/simbolo-branco.svg" download>Símbolo branco</a></p></section>
<section id="cores"><h2>Cores</h2><p class="intro">O azul ${C.azul} é a cor da marca e a cor principal de todas as interfaces. As restantes servem o texto, os fundos e os estados.</p><div class="cores">${Object.entries(brand.cores).map(cor).join('')}</div></section>
<section id="tipografia"><h2>Tipografia</h2><p class="intro">${e(brand.tipografia.principal.uso)} ${e(brand.tipografia.logotipo)}</p>
<div class="tipo"><p class="grande">Direto à solução.</p><p style="color:${C.texto}">Inter · pesos ${brand.tipografia.principal.pesos.join(', ')} · ${e(brand.tipografia.codigo.familia)} para ${e(brand.tipografia.codigo.uso.toLowerCase())}</p></div>
<h3>Forma</h3><p class="intro">Raios: ${brand.forma.raio.pequeno} px (campos, botões), ${brand.forma.raio.medio} px (blocos), ${brand.forma.raio.grande} px (cartões). Sombra: <code>${e(brand.forma.sombra)}</code>.</p></section>
<section id="escrita"><h2>Escrita</h2><p class="intro">${e(brand.escrita.lingua)} ${e(brand.escrita.tom)}</p><ul class="lista">${brand.escrita.regras.map(r => `<li>${e(r)}</li>`).join('')}</ul></section>
<section id="regras"><h2>O que não fazer</h2><div class="nao">${brand.naoFazer.map(r => `<div>${e(r)}</div>`).join('')}</div></section>
<section id="programadores"><h2>Programadores e agentes</h2><p class="intro">A marca vive no repositório <a href="${e(brand.empresa.repositorio)}">${e(brand.empresa.repositorio.replace('https://', ''))}</a>. Cada versão é uma etiqueta (<code>v${e(brand.versao)}</code>). As aplicações guardam uma cópia da versão que usam; não carregam ficheiros deste site em tempo de execução.</p>
<ul class="lista"><li><a href="brand.json">brand.json</a>: cores, tipografia, produtos, escrita e regras.</li><li><a href="ficheiros.json">ficheiros.json</a>: catálogo de ficheiros com o SHA-256 de cada um.</li><li><a href="marca/tokens.css">tokens.css</a>: variáveis CSS (<code>--noravis-azul</code>, …).</li><li><a href="llms.txt">llms.txt</a>: resumo para agentes de IA.</li></ul>
<pre>// Ficheiro de uma versão concreta
https://raw.githubusercontent.com/NORAVIS-CRM/noravis-brand/v${e(brand.versao)}/produtos/crm/logotipo-claro.svg</pre></section>
</main>
<footer>NORAVIS · Manual da marca v${e(brand.versao)} · <a href="${e(brand.empresa.site)}">${e(brand.empresa.site.replace('https://', ''))}</a> · <a href="mailto:${e(brand.empresa.contacto)}">${e(brand.empresa.contacto)}</a></footer>
</body></html>
`
}

export function llms({ brand, catalogo }) {
  const base = brand.empresa.manual
  return `# Marca NORAVIS

> Manual e ficheiros oficiais da marca NORAVIS e dos produtos ${Object.values(brand.produtos).map(p => p.nome).join(', ')}. Versão ${brand.versao}.

Fonte: ${brand.empresa.repositorio} (cada versão é uma etiqueta git, p. ex. v${brand.versao}). Os ficheiros são gerados por \`npm run gerar\` a partir de brand.json.

## Essencial
- Cor principal: ${brand.cores.azul.hex} (azul). Texto: ${brand.cores.tinta.hex}. Fundo escuro: ${brand.cores.noite.hex}.
- Tipografia: Inter (interface, site, e-mails). O lettering do logótipo é desenhado; nunca o recrie com texto.
- Logótipo de produto (padrão B): símbolo + NORAVIS em azul + nome do produto no mesmo lettering, traço mais fino, em ${brand.cores.tinta.hex} (fundo claro) ou ${brand.cores.azulNoEscuro.hex} (fundo escuro).
- Ícone/favicon: símbolo branco em quadrado azul de cantos arredondados, igual em todas as aplicações.
- Contacto oficial: ${brand.empresa.contacto} (sites, e-mails, documentos, rodapés).
- Escrita: ${brand.escrita.lingua} ${brand.escrita.tom}

## Ficheiros
- [brand.json](${base}/brand.json): regras, cores, tipografia, produtos.
- [ficheiros.json](${base}/ficheiros.json): todos os ficheiros com SHA-256.
- [tokens.css](${base}/marca/tokens.css): variáveis CSS.
${Object.entries(catalogo.produtos).map(([id, p]) => `- ${p.nome}: [claro](${base}/${p.logotipo.claro.svg}), [escuro](${base}/${p.logotipo.escuro.svg}), [e-mail](${base}/${p.email.png})`).join('\n')}
- Ícone: [SVG](${base}/marca/icone.svg), [ICO](${base}/marca/favicon.ico), [512 px](${base}/marca/icone-512.png)

## Não fazer
${brand.naoFazer.map(r => '- ' + r).join('\n')}
`
}
