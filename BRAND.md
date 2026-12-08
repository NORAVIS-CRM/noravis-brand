# Marca NORAVIS

Fonte única da marca NORAVIS e dos produtos (NORAVIS CRM, NORAVIS OS, …). O manual publicado está em <https://brand.noravis.pt>.

- **Dados:** `brand.json` (cores, tipografia, produtos, escrita e regras). É a única coisa que se edita à mão, juntamente com os desenhos em `gerar.mjs`.
- **Ficheiros:** `marca/` (NORAVIS, símbolo, ícone, `tokens.css`) e `produtos/<id>/` (logótipos e PNG para e-mail). São gerados.
- **Catálogo:** `ficheiros.json` lista cada ficheiro com o SHA-256 e diz que ficheiro usar para cada caso.

## Regras essenciais

| Tema | Regra |
|---|---|
| Cor principal | `#2848FF` (azul). Texto `#101828`, fundo escuro `#0B0D17`. Ver `brand.json` → `cores`. |
| Tipografia | Inter. O lettering do logótipo é desenhado (traços SVG) e nunca é substituído por texto. |
| Logótipo de produto (padrão B) | Símbolo + NORAVIS em azul + nome do produto no mesmo lettering, com traço mais fino: `#101828` em fundo claro, `#9DABFF` em fundo escuro. |
| Ícone e favicon | Símbolo branco num quadrado azul de cantos arredondados (`marca/icone.svg`), igual em todas as aplicações. O produto distingue-se pelo nome. |
| Contacto oficial | `hello@noravis.pt`, em todo o lado (sites, e-mails, documentos, rodapés, erros). Não divulgue caixas pessoais da equipa. |
| Escrita | Português de Portugal. Direto, claro e útil. «NORAVIS» sempre em maiúsculas; produtos como «NORAVIS CRM». |

## Que ficheiro usar

| Caso | Ficheiro |
|---|---|
| Cabeçalho de aplicação, tema claro | `produtos/<id>/logotipo-claro.svg` |
| Cabeçalho de aplicação, tema escuro | `produtos/<id>/logotipo-escuro.svg` |
| E-mails (PNG por CID, mostrado a 40 px de altura) | `produtos/<id>/email.png` |
| Favicon | `marca/icone.svg` + `marca/favicon.ico` |
| Ícone iOS / PWA | `marca/icone-180.png`, `marca/icone-192.png`, `marca/icone-512.png` |
| Documentos e PDFs | `produtos/<id>/logotipo-preto.svg` ou `-claro.svg` |
| Cores em CSS | `marca/tokens.css` (`--noravis-azul`, …) |
| Quem presta o serviço (rodapés, privacidade, termos, contratos) | `marca/empresa.json` |

## Acrescentar um produto

1. Em `brand.json` → `produtos`, junte `{ "nome": "NORAVIS X", "palavra": "X", "descricao": "…" }`.
2. Se a palavra tiver letras sem desenho, desenhe-as em `gerar.mjs` → `letras`, com o mesmo traço e a mesma altura (180).
3. Corra `npm run gerar` e confira o manual em `site/index.html`.
4. Suba a versão em `brand.json` e em `package.json`, faça commit e crie a etiqueta `vX.Y.Z`.

## Quem presta o serviço

Nome, NIF/NIPC, morada, regime de IVA e contactos do prestador escrevem-se só em `brand.json` → `empresa.entidade`. `npm run gerar` valida o NIF e gera `marca/empresa.json`, com os textos prontos (`identificacao`, `morada.linha`, `iva.texto`). O OS, o CRM e o noravis.pt sincronizam esse ficheiro e geram daí o rodapé, a privacidade e os termos: nunca escreva estes dados à mão numa aplicação.

Ao mudar o prestador (por exemplo, ao constituir a empresa: `tipo` «sociedade», firma, NIPC, `registoComercial`, `capitalSocial`), suba a versão e atualize cada aplicação no seu PR. Nos termos, uma mudança de prestador é uma nova versão do contrato.

## Usar numa aplicação

As aplicações **não** carregam ficheiros de brand.noravis.pt em tempo de execução. Guardam uma cópia de uma versão concreta (etiqueta git), sincronizada por um comando próprio de cada repositório (no CRM: `npm run marca`). Ficheiros de uma versão:
`https://raw.githubusercontent.com/NORAVIS-CRM/noravis-brand/vX.Y.Z/<caminho>`.
