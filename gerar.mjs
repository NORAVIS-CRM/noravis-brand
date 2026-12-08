// Gera todos os ficheiros da marca a partir de brand.json e dos desenhos abaixo.
//   node gerar.mjs              escreve marca/, produtos/ e site/
//   node gerar.mjs --verificar  falha se algum ficheiro gerado estiver desatualizado
import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync, rmSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import { manual, llms } from './site-modelo.mjs'

const raiz = dirname(new URL(import.meta.url).pathname)
const brand = JSON.parse(readFileSync(join(raiz, 'brand.json'), 'utf8'))
const verificar = process.argv.includes('--verificar')
const C = Object.fromEntries(Object.entries(brand.cores).map(([k, v]) => [k, v.hex]))

// ── Desenho oficial v02 ────────────────────────────────────────────────────────────────────────────
// Símbolo (coordenadas do desenho original; caixa x 222–802, y 92–916).
const simbolo = ['M430 92L222 245L640 618Q660 636 660 610V562Q660 540 644 524L456 336Q430 310 430 274Z',
  'M222 286L778 780L590 916V738Q590 714 574 698L334 484V770L222 675Z', 'M690 292L802 382V770L690 675Z']
// Lettering: traços de 180 de altura. NORAVIS mantém as posições originais; as outras letras seguem o mesmo desenho.
const noravis = ['M0 180V0M0 0L100 180M100 180V0', 'M180 0H215Q255 0 255 40V140Q255 180 215 180H180Q140 180 140 140V40Q140 0 180 0Z',
  'M295 180V0H350Q405 0 405 45Q405 90 350 90H295M350 90L415 180', 'M448 180L503 0M503 0L558 180M470 108H536',
  'M590 0L645 180M645 180L700 0', 'M758 0V180',
  'M930 22Q908 0 872 0H846Q806 0 806 44Q806 88 848 88H882Q930 88 930 134Q930 180 884 180H850Q814 180 792 158']
const noravisFim = 930
const letras = {
  A: { w: 110, d: x => `M${x} 180L${x + 55} 0M${x + 55} 0L${x + 110} 180M${x + 22} 108H${x + 88}` },
  C: { w: 120, d: x => `M${x + 120} 22Q${x + 98} 0 ${x + 62} 0H${x + 40}Q${x} 0 ${x} 40V140Q${x} 180 ${x + 40} 180H${x + 62}Q${x + 98} 180 ${x + 120} 158` },
  I: { w: 0, d: x => `M${x} 0V180` },
  M: { w: 130, d: x => `M${x} 180V0L${x + 65} 112L${x + 130} 0V180` },
  N: { w: 100, d: x => `M${x} 180V0M${x} 0L${x + 100} 180M${x + 100} 180V0` },
  O: { w: 115, d: x => `M${x + 40} 0H${x + 75}Q${x + 115} 0 ${x + 115} 40V140Q${x + 115} 180 ${x + 75} 180H${x + 40}Q${x} 180 ${x} 140V40Q${x} 0 ${x + 40} 0Z` },
  R: { w: 120, d: x => `M${x} 180V0H${x + 55}Q${x + 110} 0 ${x + 110} 45Q${x + 110} 90 ${x + 55} 90H${x}M${x + 55} 90L${x + 120} 180` },
  S: { w: 138, d: x => `M${x + 138} 22Q${x + 116} 0 ${x + 80} 0H${x + 54}Q${x + 14} 0 ${x + 14} 44Q${x + 14} 88 ${x + 56} 88H${x + 90}Q${x + 138} 88 ${x + 138} 134Q${x + 138} 180 ${x + 92} 180H${x + 58}Q${x + 22} 180 ${x} 158` },
  V: { w: 110, d: x => `M${x} 0L${x + 55} 180M${x + 55} 180L${x + 110} 0` },
}
const espacoLetras = 40, espacoProduto = 122
function palavra(texto, inicio) {
  let x = inicio
  const caminhos = [...texto.toUpperCase()].map(letra => {
    const g = letras[letra]
    if (!g) throw new Error('Letra sem desenho no lettering: ' + letra)
    const d = g.d(x); x += g.w + espacoLetras; return d
  })
  return { caminhos, fim: x - espacoLetras }
}

// Transformações do logótipo original (viewBox 1900×620).
const T = { simbolo: 'translate(20 20) scale(.58)', letras: (x = 700) => `translate(${x} 220) scale(.95)` }
const sx = v => 20 + v * .58, lx = v => 700 + v * .95
const traco = 28, tracoProduto = 18

function logotipo({ produto, simboloCor, nomeCor, produtoCor, titulo }) {
  const p = produto ? palavra(produto, noravisFim + espacoProduto) : null
  const margem = 40
  const x0 = sx(222) - margem, y0 = sx(92) - margem, fim = lx(p ? p.fim : noravisFim) + traco * .95 / 2 + margem
  const w = +(fim - x0).toFixed(1), h = +(sx(916) - sx(92) + 2 * margem).toFixed(1)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${titulo}">
<title>${titulo}</title>
<g fill="${simboloCor}" transform="${T.simbolo}">${simbolo.map(d => `<path d="${d}"/>`).join('')}</g>
<g fill="none" stroke="${nomeCor}" stroke-width="${traco}" stroke-linejoin="bevel" transform="${T.letras()}">${noravis.map(d => `<path d="${d}"/>`).join('')}</g>${p ? `
<g fill="none" stroke="${produtoCor}" stroke-width="${tracoProduto}" stroke-linejoin="bevel" transform="${T.letras()}">${p.caminhos.map(d => `<path d="${d}"/>`).join('')}</g>` : ''}
</svg>
`
  return { svg, w, h }
}

function simboloSvg(cor, titulo) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="182 52 660 904" width="660" height="904" role="img" aria-label="${titulo}">
<title>${titulo}</title>
<g fill="${cor}">${simbolo.map(d => `<path d="${d}"/>`).join('')}</g>
</svg>
`
}
// Ícone de aplicação: quadrado azul com cantos arredondados e o símbolo branco centrado.
const icone = (() => {
  const s = .41, w = 580 * s, h = 824 * s, tx = (512 - w) / 2 - 222 * s, ty = (512 - h) / 2 - 92 * s
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="NORAVIS">
<title>NORAVIS</title>
<rect width="512" height="512" rx="112" fill="${C.azul}"/>
<g fill="${C.branco}" transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s})">${simbolo.map(d => `<path d="${d}"/>`).join('')}</g>
</svg>
`
})()

// ── Rasterização ───────────────────────────────────────────────────────────────────────────────────
const png = (svg, opcoes) => Buffer.from(new Resvg(svg, { fitTo: opcoes, font: { loadSystemFonts: false } }).render().asPng())
function ico(svg, tamanhos) {
  const imagens = tamanhos.map(t => png(svg, { mode: 'width', value: t }))
  const cabecalho = Buffer.alloc(6 + 16 * imagens.length)
  cabecalho.writeUInt16LE(0, 0); cabecalho.writeUInt16LE(1, 2); cabecalho.writeUInt16LE(imagens.length, 4)
  let posicao = cabecalho.length
  imagens.forEach((imagem, i) => {
    const o = 6 + 16 * i, t = tamanhos[i]
    cabecalho.writeUInt8(t >= 256 ? 0 : t, o); cabecalho.writeUInt8(t >= 256 ? 0 : t, o + 1)
    cabecalho.writeUInt16LE(1, o + 4); cabecalho.writeUInt16LE(32, o + 6)
    cabecalho.writeUInt32LE(imagem.length, o + 8); cabecalho.writeUInt32LE(posicao, o + 12)
    posicao += imagem.length
  })
  return Buffer.concat([cabecalho, ...imagens])
}

// ── Saída ──────────────────────────────────────────────────────────────────────────────────────────
const ficheiros = new Map()
const por = (caminho, conteudo) => ficheiros.set(caminho, typeof conteudo === 'string' ? Buffer.from(conteudo) : conteudo)

const variantes = {
  claro: { simboloCor: C.azul, nomeCor: C.azul, produtoCor: C.tinta, fundo: 'claro' },
  escuro: { simboloCor: C.branco, nomeCor: C.branco, produtoCor: C.azulNoEscuro, fundo: 'escuro' },
  preto: { simboloCor: C.tinta, nomeCor: C.tinta, produtoCor: C.tinta, fundo: 'claro' },
  branco: { simboloCor: C.branco, nomeCor: C.branco, produtoCor: C.branco, fundo: 'escuro' },
}
const catalogo = { versao: brand.versao, marca: {}, produtos: {} }

for (const [nome, v] of Object.entries(variantes)) {
  const { svg } = logotipo({ ...v, titulo: 'NORAVIS' })
  por(`marca/noravis-${nome}.svg`, svg)
  por(`marca/noravis-${nome}.png`, png(svg, { mode: 'width', value: 1200 }))
}
for (const [nome, cor] of [['azul', C.azul], ['preto', C.tinta], ['branco', C.branco]]) por(`marca/simbolo-${nome}.svg`, simboloSvg(cor, 'NORAVIS — símbolo'))
por('marca/icone.svg', icone)
por('marca/favicon.ico', ico(icone, [16, 32, 48]))
for (const t of [180, 192, 512]) por(`marca/icone-${t}.png`, png(icone, { mode: 'width', value: t }))
catalogo.marca = { logotipo: Object.fromEntries(Object.keys(variantes).map(n => [n, { svg: `marca/noravis-${n}.svg`, png: `marca/noravis-${n}.png` }])),
  simbolo: { azul: 'marca/simbolo-azul.svg', preto: 'marca/simbolo-preto.svg', branco: 'marca/simbolo-branco.svg' },
  icone: { svg: 'marca/icone.svg', ico: 'marca/favicon.ico', png180: 'marca/icone-180.png', png192: 'marca/icone-192.png', png512: 'marca/icone-512.png' } }

for (const [id, produto] of Object.entries(brand.produtos)) {
  const entrada = { nome: produto.nome, logotipo: {} }
  for (const [nome, v] of Object.entries(variantes)) {
    const { svg, w, h } = logotipo({ ...v, produto: produto.palavra, titulo: produto.nome })
    por(`produtos/${id}/logotipo-${nome}.svg`, svg)
    por(`produtos/${id}/logotipo-${nome}.png`, png(svg, { mode: 'width', value: 1200 }))
    entrada.logotipo[nome] = { svg: `produtos/${id}/logotipo-${nome}.svg`, png: `produtos/${id}/logotipo-${nome}.png`, proporcao: +(w / h).toFixed(4) }
  }
  // Para e-mails: PNG claro com 120 px de altura (mostrado a 40 px).
  por(`produtos/${id}/email.png`, png(logotipo({ ...variantes.claro, produto: produto.palavra, titulo: produto.nome }).svg, { mode: 'height', value: 120 }))
  entrada.email = { png: `produtos/${id}/email.png`, altura: 40, largura: Math.round(40 * entrada.logotipo.claro.proporcao) }
  catalogo.produtos[id] = entrada
}

por('marca/tokens.css', `/* Gerado a partir de brand.json (v${brand.versao}). Não editar. */
:root {
${Object.entries(brand.cores).map(([k, v]) => `  --noravis-${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: ${v.hex};`).join('\n')}
  --noravis-fonte: 'Inter', ${brand.tipografia.principal.alternativas};
  --noravis-fonte-codigo: 'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace;
  --noravis-raio-pequeno: ${brand.forma.raio.pequeno}px;
  --noravis-raio-medio: ${brand.forma.raio.medio}px;
  --noravis-raio-grande: ${brand.forma.raio.grande}px;
  --noravis-sombra: ${brand.forma.sombra};
}
`)
catalogo.tokens = 'marca/tokens.css'

// Quem presta os serviços: as aplicações sincronizam marca/empresa.json e geram daí o rodapé, a privacidade e os termos.
const entidade = brand.empresa.entidade
function nifValido(n) {
  if (!/^\d{9}$/.test(n)) return false
  const soma = [...n.slice(0, 8)].reduce((t, d, i) => t + Number(d) * (9 - i), 0)
  const controlo = 11 - (soma % 11)
  return (controlo >= 10 ? 0 : controlo) === Number(n[8])
}
if (!['pessoa-singular', 'sociedade'].includes(entidade.tipo)) throw new Error('empresa.entidade.tipo: pessoa-singular ou sociedade')
if (!entidade.nome || !nifValido(entidade.nif)) throw new Error('empresa.entidade: nome e NIF/NIPC válido são obrigatórios')
if (entidade.tipo === 'sociedade' && (!entidade.registoComercial || !entidade.capitalSocial))
  throw new Error('empresa.entidade: uma sociedade precisa de registoComercial e capitalSocial')
const faltam = ['rua', 'codigoPostal', 'localidade', 'pais'].filter(k => !entidade.morada[k])
if (faltam.length) console.warn(`Aviso: empresa.entidade.morada sem ${faltam.join(', ')}.`)
const nifFormatado = entidade.nif.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')
const m = entidade.morada
const morada = [m.rua, [m.codigoPostal, m.localidade].filter(Boolean).join(' '), m.pais].filter(Boolean).join(', ')
const sociedade = entidade.tipo === 'sociedade'
const identificacao = sociedade
  ? `${brand.empresa.nome} é a marca comercial de ${entidade.nome}, NIPC ${nifFormatado}, com sede em ${morada}, matriculada na ${entidade.registoComercial}, com o capital social de ${entidade.capitalSocial}.`
  : `${brand.empresa.nome} é a marca comercial de ${entidade.nome}, NIF ${nifFormatado}, com morada profissional em ${morada}.`
por('marca/empresa.json', JSON.stringify({
  $comentario: `Gerado a partir de brand.json (v${brand.versao}). Não editar: mude brand.json no repositório da marca.`,
  versao: brand.versao,
  marca: brand.empresa.nome,
  site: brand.empresa.site,
  tipo: entidade.tipo,
  nome: entidade.nome,
  nif: entidade.nif,
  nifFormatado,
  rotuloNif: sociedade ? 'NIPC' : 'NIF',
  morada: { ...m, linha: morada },
  iva: { ...entidade.iva, texto: entidade.iva.regime === 'isento' ? `Isento de IVA ao abrigo do ${entidade.iva.fundamento}.` : `IVA à taxa legal em vigor.` },
  registoComercial: entidade.registoComercial,
  capitalSocial: entidade.capitalSocial,
  contactos: entidade.contactos,
  encarregadoProtecaoDados: entidade.encarregadoProtecaoDados,
  consumidores: entidade.consumidores,
  identificacao,
}, null, 2) + '\n')
catalogo.empresa = 'marca/empresa.json'

// Os PNG/ICO podem variar uns bytes entre sistemas; na verificação usam-se os que estão no repositório
// (os SVG de onde saem são verificados à risca).
if (verificar) for (const f of [...ficheiros.keys()].filter(f => /\.(png|ico)$/.test(f)))
  if (existsSync(join(raiz, f))) ficheiros.set(f, readFileSync(join(raiz, f)))

// Lista de ficheiros com o hash, para as aplicações sincronizarem uma versão concreta.
const lista = [...ficheiros.keys()].sort()
por('ficheiros.json', JSON.stringify({ versao: brand.versao, catalogo,
  ficheiros: Object.fromEntries(lista.map(f => [f, createHash('sha256').update(ficheiros.get(f)).digest('hex')])) }, null, 2) + '\n')

// Manual (site estático servido em brand.noravis.pt).
const inter = readFileSync(join(raiz, 'tipografia/Inter-Medium.ttf'))
por('site/index.html', manual({ brand, catalogo, C, ficheiro: f => ficheiros.get(f) }))
por('site/llms.txt', llms({ brand, catalogo }))
por('site/robots.txt', 'User-agent: *\nAllow: /\n')
for (const f of [...ficheiros.keys()].filter(f => /^(marca|produtos)\//.test(f) || f === 'ficheiros.json')) por('site/' + f, ficheiros.get(f))
por('site/brand.json', readFileSync(join(raiz, 'brand.json')))
por('site/tipografia/Inter-Medium.ttf', inter)

// ── Escrever ou verificar ──────────────────────────────────────────────────────────────────────────
const diferentes = []
for (const [caminho, conteudo] of ficheiros) {
  const destino = join(raiz, caminho)
  const atual = existsSync(destino) ? readFileSync(destino) : null
  if (atual && atual.equals(conteudo)) continue
  if (verificar) { diferentes.push(caminho); continue }
  mkdirSync(dirname(destino), { recursive: true }); writeFileSync(destino, conteudo)
}
// Ficheiros gerados que já não existem na fonte.
for (const pasta of ['marca', 'produtos', 'site']) {
  const visitar = d => existsSync(join(raiz, d)) ? readdirSync(join(raiz, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? visitar(join(d, e.name)) : [join(d, e.name)]) : []
  for (const f of visitar(pasta)) if (!ficheiros.has(f) && !f.startsWith('marca/fonte-')) {
    if (verificar) diferentes.push(f + ' (a mais)'); else rmSync(join(raiz, f))
  }
}
if (verificar && diferentes.length) { console.error('Ficheiros desatualizados; corra `npm run gerar`:\n' + diferentes.join('\n')); process.exit(1) }
console.log(verificar ? 'Marca atualizada.' : `Gerados ${ficheiros.size} ficheiros (v${brand.versao}).`)
