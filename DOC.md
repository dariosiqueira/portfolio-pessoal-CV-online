

# DOCUMENTAÇÃO TÉCNICA — PORTFÓLIO PESSOAL

**Versão:** 1.1.0  
**Data:** 26 de agosto de 2025  
**Autor:** Dario C. S. Sobrinho

---

## 1. Estrutura de Pastas e Arquivos

```
www/
├── index.html
├── DOC.md
├── Css/
│   └── style.css
├── Js/
│   ├── bannerPrincipal.js
│   ├── FormSubmit.js
│   └── menu.js
├── Img/
│   ├── banner/
│   │   ├── 1.png ... 5.png
│   ├── icones/
│   │   └── logo.png
│   ├── img/
│   │   ├── 1.png ... 3.png
```

**index.html**: Estrutura principal do site, conecta todos os arquivos e define as seções e IDs usados pelos scripts e estilos.
**Css/style.css**: Estilos globais, responsividade, acessibilidade e padronização visual. Cores e medidas padronizadas (ex: preto: #000, branco: #fff, cinza: #e0e0e0, espaçamentos em px/em/vw).
**Js/bannerPrincipal.js**: Carrossel de imagens do banner, navegação, animação e controle automático.
**Js/menu.js**: Menu responsivo, controle de estado, acessibilidade e eventos.
**Js/FormSubmit.js**: Envio do formulário de contato via AJAX, feedback ao usuário, proteção anti-spam.
**Imagens**: Separadas por função (banner, ícones, imagens gerais).

---

## 2. Funcionalidades e Correlações

- **Menu Responsivo**: Utiliza `MenuManager` para controlar o menu principal. Elementos: `#menu-toggle`, `#menu`. Classes: `.menu-container`, `.menu`, `.expanded`. Eventos: clique, ESC, clique fora, links.
- **Banner Principal**: Carrossel com imagens de `Img/banner/`, navegação por botões e dots. Variáveis: `bannerImages`, `currentIndex`, `intervalId`. Funções: `showBanner`, `nextBanner`, `resetInterval`. Elemento: `#banner-principal`.
- **Formulário de Contato**: Envio via AJAX para FormSubmit, feedback dinâmico, honeypot anti-spam. Elementos: `#form-contato`, `#mensagem-status`, campo oculto `_honey`. Variáveis: `form`, `btn`, `statusMsg`. Função: `mostrarMensagem`.
- **Seções**: `#sobre`, `#formacao`, `#portfolio`, `#contato` — cada uma com estrutura própria e tags específicas.
- **Rodapé**: Atualização automática do ano via JS. Elemento: `#ano`.

---

## 3. Hierarquia, Tags e IDs

- Estrutura clara: `<header>` > `<main id="conteudo">` > `<section>` > `<footer>`.
- IDs e classes padronizados para fácil manipulação: `#banner-principal`, `.banner-img`, `.banner-nav`, `.banner-btn`, `.banner-dot`, `.active`, `.container`, `.topbar`, `.title`, `.formacao-table`, `.tags`, `.tag`, `.grid`, `.card`, `.btn-primary`, `.skip-link`, `footer`.
- Tags HTML semânticas para acessibilidade e SEO.

---

## 4. Variáveis, Classes e Conexões

### JavaScript

- **MenuManager (menu.js)**: Propriedades: `menuToggle`, `menu`, `isExpanded`. Métodos: `init`, `setup`, `setupEvents`, `toggleMenu`, `openMenu`, `closeMenu`, `getState`. Conexão direta com elementos do DOM e eventos.
- **bannerPrincipal.js**: `bannerImages` (array de imagens), `currentIndex` (índice atual), `intervalId` (controle do tempo). Funções: `createBannerImg`, `createNav`, `showBanner`, `nextBanner`, `resetInterval`. Manipula DOM e animações.
- **FormSubmit.js**: `form` (formulário), `btn` (botão), `statusMsg` (mensagem de status). Função: `mostrarMensagem`. Envio AJAX, tratamento de resposta, acessibilidade.

### CSS

- Cores e medidas padronizadas: preto `#000`, branco `#fff`, cinza `#e0e0e0`, bordas arredondadas, espaçamentos em px/em/vw.
- Classes reutilizadas para evitar redundância: `.container`, `.card`, `.btn-primary`, `.tag`, `.banner-img`, `.banner-dot`, `.formacao-table`, `.grid`, `.sr-only`.
- Media queries para responsividade, evitando duplicidade de regras.

---

## 5. Integridade e Boas Práticas

- Estrutura modular: cada funcionalidade em seu arquivo, facilitando manutenção e expansão.
- Nomes de variáveis e classes padronizados e descritivos.
- Tags e IDs únicos para evitar conflitos.
- Comentários explicativos nos arquivos JS e CSS.
- Acessibilidade garantida por ARIA, skip-link, foco visível e feedback dinâmico.
- Imagens organizadas por contexto, facilitando substituição e atualização.

---

## 6. Recomendações para Alterações Futuras

- Manter padronização de nomes e cores.
- Centralizar variáveis de cor e medidas no início do CSS para fácil ajuste.
- Adicionar novas seções ou funcionalidades em arquivos separados.
- Atualizar DOC.md sempre que houver mudanças estruturais ou funcionais.
- Validar integridade das conexões entre HTML, CSS e JS após alterações.

---

## 7. Resumo do Escopo

O projeto é um portfólio pessoal modular, responsivo e acessível, com estrutura clara e separação de responsabilidades. Todos os arquivos, variáveis, tags e classes estão correlacionados para facilitar manutenção, expansão e entendimento por outros desenvolvedores.

