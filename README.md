# Arena Tabuleiro de Areia

Projeto React criado com Vite, seguindo a estrutura de componentes funcionais, props, `useState` e CSS separado.

## Como executar

1. Abra a pasta do projeto no VS Code.
2. Abra o terminal na pasta do projeto.
3. Execute `npm install`.
4. Execute `npm run dev`.
5. Abra no navegador o endereço exibido pelo Vite.

## Organização

- `src/App.jsx`: inicia o sistema de rotas.
- `src/Routes/`: configura as páginas com `createBrowserRouter` e `RouterProvider`.
- `src/Pages/`: contém as páginas inicial, cadastro e clima.
- `src/components/`: reúne os componentes reutilizados e o layout principal com `Outlet`.
- `src/Config/`: guarda as configurações utilizadas no consumo da API.
- `src/assets/`: imagens usadas em ícones, logotipos e fotos.

## Navegação

A aplicação utiliza `react-router-dom` para alternar entre as páginas inicial, cadastro e clima sem recarregar todo o navegador. Os links internos são feitos com o componente `Link`.

## Informações do clima

A página Clima consulta a API Open-Meteo utilizando `axios`. A chamada é feita com `async/await` dentro do `useEffect`, e os dados são armazenados com `useState`. A tela apresenta a temperatura, a velocidade do vento e uma recomendação de acordo com a velocidade registrada.

## Observação sobre o cadastro

O formulário valida os campos no navegador e apresenta mensagens de erro ou sucesso. Os dados não são enviados a um servidor nem ficam salvos depois que a página é recarregada.
