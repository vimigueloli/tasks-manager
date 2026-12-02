# Artefact Gerenciador de Tarefas

**Idiomas:** Português | [English](./README.en.md)

Esse projeto foi feito para exercitar a aplicação de um front-end com [Next.js](https://nextjs.org/), integrado a um back-end feito com [tRPC](https://trpc.io/). É uma aplicação simples que realiza as operações CRUD (*Create Read Update Delete*) relacionadas à entidade `Task`.

![Tela inicial da aplicação](./public/documentation-images/print4.png)

## Índice

- [Estrutura e funcionamento](#estrutura-e-funcionamento)
- [Vantagens do Next.js integrado ao tRPC](#vantagens-do-nextjs-integrado-ao-trpc)
- [Instalando e executando o projeto](#instalando-e-executando-o-projeto)

## Estrutura e funcionamento
A estrutura montada consiste em uma aplicação **Next.js** que contém não só o front-end, mas também o back-end do projeto. O back-end utiliza o **tRPC**, que é hospedado em conjunto com o front-end tanto para comunicações internas quanto para chamadas de API. Como esse projeto não tem integração com banco de dados, ele utiliza a memória local do ambiente que hospeda o **Next.js** para salvar os dados.

![Ilustração da estrutura de código do projeto](./public/documentation-images/print3.png)

## Vantagens do Next.js integrado ao tRPC
É interessante destacar o funcionamento especial que a integração do **Next.js** com o **tRPC** pode trazer. 

O **Next.js** já é conhecido por facilitar a aplicação de SSR (*Server-Side Rendering*), uma abordagem que executa no lado do servidor do front-end as requisições necessárias para montar o HTML do usuário. Isso pode trazer vantagens de segurança, já que oculta algumas chamadas de API que o front-end precisa executar. Também pode ajudar a melhorar o FCP (*First Contentful Paint*) da página, exibindo instantaneamente parte dela mesmo que o HTML completo ainda não esteja formado, e principalmente pode melhorar o TTI (*Time to Interactive*) da página, já que pode armazenar em cache a resposta de algumas requisições no servidor e acelerar o retorno do HTML já finalizado.

Por isso, o **tRPC** traz uma adição interessante a esse conjunto. Como ele é hospedado junto à parte server do front-end, permite que o servidor se comunique diretamente com o back-end durante um processo de **SSR**, sem realizar uma requisição HTTP. Isso acelera bastante o processo de comunicação e o retorno do HTML finalizado para o usuário.

![Ilustração do processo de SSR desta aplicação](./public/documentation-images/print1.png)

Esse projeto se beneficia ainda mais dessa abordagem porque utiliza a memória do servidor sem comunicação com um banco de dados externo. Caso houvesse integração com um banco de dados, a implementação ainda reduziria etapas de comunicação, mas não seria tão rápida quanto na configuração atual.

![Ilustração do processo de SSR com banco de dados](./public/documentation-images/print2.png)

## Instalando e executando o projeto
Para executar este projeto, espera-se que você já tenha o [Node.js](https://nodejs.org/pt-br) instalado. Com o **Node.js** instalado, clone este projeto e abra o terminal na pasta dele para executar os seguintes comandos:

```bash
# instale as dependências
npm install
# gere a build do projeto
npm run build
# execute o projeto
npm start
```

Após isso, você pode testar a aplicação acessando-a localmente pela porta 3000 ou por este [atalho](http://localhost:3000).