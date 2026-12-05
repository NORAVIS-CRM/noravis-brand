# AGENTS.md

Repositório da marca NORAVIS. Antes de mexer em marca, logótipos, cores, ícones ou tom de escrita, em qualquer projeto NORAVIS, leia `BRAND.md` e `brand.json`.

- Edite só `brand.json`, `gerar.mjs` (desenhos) e `site-modelo.mjs` (manual). Tudo em `marca/`, `produtos/`, `site/` e `ficheiros.json` é gerado: corra `npm run gerar` e faça commit do resultado. A CI corre `npm run verificar`.
- Nunca altere o desenho do símbolo nem do lettering NORAVIS (v02) sem pedido explícito do Miguel.
- Cada mudança publicada sobe a versão (`brand.json` e `package.json`) e recebe uma etiqueta `vX.Y.Z`. As aplicações atualizam-se por PR próprio.
- O site `site/` é publicado em <https://brand.noravis.pt> (Dokploy, projeto «NORAVIS», `Dockerfile`).
- Português de Portugal em textos, commits e documentação.
