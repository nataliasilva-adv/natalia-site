# natalia.adv.br — site institucional

Site estático gerado por `build.mjs`, com painel de publicações em `/admin` (Sveltia CMS) e hospedagem prevista no GitHub Pages.

## Estrutura

```
build.mjs                 gerador do site (lê os dados e os artigos e grava em dist/)
src/data/site.mjs         dados institucionais: telefone, e-mail, redes, categorias, menu
src/data/paginas.mjs      textos das páginas, núcleos de atuação, serviços e perguntas frequentes
src/css/site.css          identidade visual (cores, tipografia, layout)
src/js/site.js            menu do celular, filtro de categorias, compartilhamento, formulário
src/img/                  monograma, fotografias, favicon e imagem de compartilhamento
src/fonts/                fontes hospedadas no próprio site (EB Garamond e Inter, licença OFL)
content/artigos/          publicações de Atualidades Jurídicas, uma por arquivo .md
uploads/                  imagens enviadas pelo painel
admin/                    painel de publicações (index.html e config.yml)
.github/workflows/        publicação automática a cada alteração
```

## Comandos

```
npm install          instala as dependências (uma vez)
npm run build        gera o site para publicação em dist/
npm run preview      gera uma versão para abrir direto no navegador (dist/index.html)
```

## Publicações

Cada publicação é um arquivo em `content/artigos/` cujo nome vira o endereço:
`content/artigos/meu-artigo.md` → `natalia.adv.br/atualidades/meu-artigo/`.
O painel em `natalia.adv.br/admin` cria e edita esses arquivos sem contato com o código.

Campos: `titulo`, `data`, `atualizado` (opcional), `categoria` (`familia`, `agrario`, `ambiental`, `legislacao`),
`formato`, `resumo`, `capa` (opcional), `legislacao` (lista), `fontes` (lista de título e URL), `rascunho`.

## Alterações institucionais

Telefone, e-mail, redes sociais e o nome de usuário do Instagram ficam em `src/data/site.mjs`.
Textos das páginas, serviços e perguntas frequentes ficam em `src/data/paginas.mjs`.
