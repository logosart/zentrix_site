# Site Zentrix Digital

Site estático (HTML, CSS e JavaScript, sem build nem dependências) publicado em https://zentrixdigital.com.br.

## Arquivos

- `index.html`: página principal.
- `contato/index.html`: página curta de canais, em `/contato`, para usar em bio e cartão.
- `styles.css`: estilos das duas páginas. As cores gerais ficam em `:root`; as de cada camada (integrações, automações, sistemas, sites) ficam em `.p1` a `.p4`.
- `script.js`: menu do celular, camadas da abertura, demonstrações por setor e formulário.
- `escultura.js`: logo em 3D da seção Processo e da página de contato (WebGL2). Onde não houver suporte, aparece o logo em SVG.
- `fonts/`: fonte Funnel Display (licença OFL) hospedada no próprio site.
- `img/`: logos e a imagem de compartilhamento (`og.jpg`).
- `robots.txt` e `sitemap.xml`: indexação.

## Onde trocar os contatos

- WhatsApp: `5563984150215` (principal, também no `action` do formulário) e `5563999995997`, em `index.html` e `contato/index.html`. O número escrito na tela e o `telephone` do JSON-LD mudam junto.
- E-mail: `zentrixdigital.dev@gmail.com`, em `index.html`, `contato/index.html` e `script.js`.

O formulário não grava nada: ele monta a mensagem e abre o WhatsApp ou o programa de e-mail do visitante.

## Rodar localmente

`npx serve .` ou qualquer servidor de arquivos estáticos.
