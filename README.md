<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/logo-escuro.png">
  <img src="public/brand/logo-claro.png" alt="Tudo Incluso Store" width="386">
</picture>

# Tudo Incluso Store

Site do cliente da Tudo Incluso Store, um web commerce completo de informática que vende produtos, presta serviços e aluga equipamentos de TI. O nome brinca com a sigla TI (Tecnologia da Informação): produtos, serviços e locação de TI, tudo incluso.

Este repositório faz parte de um sistema com três projetos:

* **tudo-incluso-store** (este): loja para o cliente final
* [tudo-incluso-admin](https://github.com/fiuzaheitor/tudo-incluso-admin): painel administrativo
* [tudo-incluso-api](https://github.com/fiuzaheitor/tudo-incluso-api): API REST em C# que atende os dois front-ends

## Stack

* Next.js 16 com App Router, Cache Components e Partial Prerendering
* React 19 e TypeScript
* SCSS com Sass, em CSS Modules (um `*.module.scss` por componente), com tokens e mixins compartilhados
* lucide-react para os ícones
* `next/font` (Space Grotesk, Geist e Geist Mono) e `next/image`, com otimização e carregamento sob demanda das imagens

## Estrutura

```
src/
  app/          rotas do App Router: páginas, layouts, not-found e error, todos enxutos
  components/
    layout/     cabeçalho, rodapé, logo, menu do celular, link para pular ao conteúdo e telas de erro e 404
    ui/         peças genéricas: botão, campo, seletor de quantidade, estrelas, chips, paginação, estados vazios e de carregamento
    home/       banner, categorias, vitrines, frentes de negócio e barra de confiança da página inicial
    catalog/    listagem com filtros, card do item, preço e grade de itens
    item/       página do item: compra, especificações e avaliações
    cart/       carrinho, linha do carrinho, resumo e opções de frete
    checkout/   finalização da compra, etapas, pagamento e confirmação do pedido
    account/    área do cliente: pedidos, serviços e dados cadastrais
    auth/       login, cadastro, recuperação de senha e proteção das páginas logadas
  contexts/     sessão (AuthContext) e carrinho (CartContext)
  hooks/        localStorage, cotação e escolha de frete, pedidos e preferência de movimento reduzido
  services/     cliente HTTP da API e funções do catálogo
  types/        tipos da API e do carrinho
  utils/        formatação, validação, carrinho, navegação e helpers pequenos
  styles/       globals.scss (reset e base), _tokens.scss (cores, raios, sombras, breakpoints) e _mixins.scss
public/         logos e imagens dos banners
```

Cada componente fica em uma pasta com o mesmo nome, com o `.tsx` e o `.module.scss` lado a lado. As cores, raios e sombras viram variáveis CSS em `:root`, e os breakpoints e mixins chegam aos módulos por `@use`.

## Como rodar

Pré-requisitos: Node.js 20 ou mais novo e a API rodando em `http://localhost:5080` (veja o README do tudo-incluso-api).

```bash
npm install
cp .env.example .env.local
npm run dev
```

A loja abre em `http://localhost:3000`. A variável `NEXT_PUBLIC_API_URL` define o endereço da API (padrão `http://localhost:5080`).

Outros comandos:

* `npm run build` e `npm start`: build e servidor de produção
* `npm run lint`: análise estática com ESLint

Os dados são buscados na hora de cada acesso. Se a API estiver fora do ar, o build funciona normalmente e as páginas abrem com um aviso no lugar dos dados.

### Conta de demonstração

| E-mail | Senha |
| --- | --- |
| `cliente@tudoincluso.dev` | `Cliente@123` |

## Páginas e funcionalidades

| Rota | O que tem |
| --- | --- |
| `/` | Banner promocional em carrossel (avança sozinho, pausa com o mouse ou o foco, controles acessíveis), categorias, destaques, produtos em oferta com preço antigo riscado e percentual de desconto, as três frentes de negócio e a barra de confiança (frete, garantia e suporte) |
| `/produtos`, `/servicos`, `/locacao` | Listagem de cada frente com filtro por categoria, ordenação, busca e paginação, tudo guardado na URL. Cada card mostra nome, foto, descrição, valor e avaliação |
| `/ofertas`, `/busca` | A mesma listagem cobrindo todo o catálogo |
| `/item/[slug]` | Foto, descrição, especificações, preço, nota, quantidade, diárias de locação (1 a 90), aviso de produto esgotado, avaliações e formulário para avaliar |
| `/carrinho` | Carrinho salvo no navegador, alteração de quantidade e diárias, cálculo automático de subtotal e total e frete fictício por CEP com escolha da opção |
| `/checkout` | Exige login, traz o endereço do cadastro, frete, pagamento simulado (Pix, cartão de crédito ou boleto) e confirmação com o código do pedido |
| `/entrar`, `/cadastro`, `/recuperar-senha` | Login, cadastro e recuperação de senha simulada, com validação dos campos |
| `/conta/pedidos` | Meus pedidos: código, data, status, itens e totais |
| `/conta/servicos` | Meus serviços: serviços contratados e locações com status, diárias e datas |
| `/conta/dados` | Dados cadastrais editáveis |

Requisitos atendidos:

* Página inicial com banner promocional, categorias, destaques e produtos em oferta
* Venda de produtos, prestação de serviços e locação de equipamentos: loja de hardware, assistência técnica, venda de softwares, hospedagem de sites, locação de equipamentos, consultoria em TI e suporte remoto
* Sistema de login com cadastro, recuperação de senha e área do cliente
* Carrinho com cálculo automático e frete fictício
* Checkout com pagamento simulado
* Painel do cliente com pedidos, serviços e dados cadastrais
* Layout responsivo, com menu lateral no celular e grades que se reorganizam
* Acessibilidade: link para pular ao conteúdo, landmarks, rótulos em todos os campos, foco visível, textos alternativos, carrossel e menus operáveis pelo teclado, avisos do carrinho com `aria-live` e respeito a `prefers-reduced-motion`
* Desempenho: imagens otimizadas com `next/image`, carregamento sob demanda e páginas que exibem uma casca estática enquanto os dados chegam por streaming

## Identidade visual

Tema claro, com fundo branco `#FFFFFF`, superfícies em verde bem claro (`#F7FAF7` e `#EEF4EF`), bordas `#DCE5DE`, texto `#12261E` e texto secundário `#55665E`.

* Verde `#0F5A43` é a cor principal: botões, links, anel de foco, o banner da página inicial e o símbolo do logo, sempre com texto branco por cima.
* Amarelo `#FFD23F` marca ofertas e destaques: selos de desconto, contador do carrinho, botão e barra de progresso do banner, com texto `#1B1714`.
* Cada frente de negócio tem a sua cor, usada em selos, chips e detalhes:

| Frente | Cor |
| --- | --- |
| Produtos | rosa `#B23A6F` |
| Serviços | prata `#55606D` |
| Locação | cobre `#A0521A` |

Cores de estado: erro `#C2362B`, sucesso `#1F7A4D` e alerta `#8A6100`.

O logo é o monograma TI: um quadrado verde de cantos arredondados com as letras TI em branco e um pequeno ponto rosa, ao lado do nome Tudo Incluso Store. O símbolo também é o favicon e o ícone de atalho no celular (`app/icon.png` e `app/apple-icon.png`), e as versões completas do logo ficam em `public/brand`.

Como detalhe discreto, o topo da página inicial, as telas de login e a página 404 têm ao fundo um padrão de pontos e trilhas que lembra uma placa de circuito.

Tipografia: Space Grotesk nos títulos, Geist no texto e Geist Mono em preços, códigos e especificações. Cartões têm cantos de 14px; campos e botões, 10px.

## Referências visuais

* [Foysal UI no Dribbble](https://dribbble.com/foysal_ui), com as lojas NEXA e VELORA
* [Eaminux no Dribbble](https://dribbble.com/eaminux), com Avenix e Axionics
* [Sans Design no Dribbble, tag electronic](https://dribbble.com/sans-design/tags/electronic), com a loja Zalada
* [21st.dev, componentes de sidebar](https://21st.dev/community/components/explore/shadcn-sidebar)
