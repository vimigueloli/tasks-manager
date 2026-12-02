# Artefact Task Manager

**Languages:** [Português](./README.md) | English

This project was created to practice building a front-end with [Next.js](https://nextjs.org/) integrated with a back-end built with [tRPC](https://trpc.io/). It is a simple application that performs CRUD (*Create Read Update Delete*) operations related to the `Task` entity.

![Application home screen](./public/documentation-images/print4.png)

## Table of Contents

- [Structure and operation](#structure-and-operation)
- [Advantages of Next.js integrated with tRPC](#advantages-of-nextjs-integrated-with-trpc)
- [Installing and running the project](#installing-and-running-the-project)

## Structure and operation

The project consists of a **Next.js** application that includes both the front-end and the back-end. The back-end uses **tRPC**, hosted together with the front-end for both internal communication and API calls. This project is not integrated with a database, so it uses the local memory of the environment hosting **Next.js** to store data.

![Project code structure illustration](./public/documentation-images/print3.png)

## Advantages of Next.js integrated with tRPC

It is worth highlighting the special behavior provided by integrating **Next.js** with **tRPC**.

**Next.js** is known for simplifying SSR (*Server-Side Rendering*), an approach that executes the requests needed to build the user's HTML on the front-end server. This can improve security by hiding some API calls required by the front-end, improve FCP (*First Contentful Paint*) by immediately displaying part of the page even if the complete HTML has not been generated yet, and improve TTI (*Time to Interactive*) by caching responses from some server-side requests and speeding up delivery of the completed HTML.

**tRPC** adds an interesting improvement to this setup. Since it is hosted alongside the server-side portion of the front-end, it allows the server to communicate directly with the back-end during an **SSR** process instead of making an HTTP request. This significantly speeds up communication and the delivery of the final HTML to the user.

![SSR process illustration for this application](./public/documentation-images/print1.png)

This works especially well for this project because it uses server memory without communication with an external database. If the project used a database, it would still reduce communication steps, but not as significantly as in the current setup.

![SSR process with database illustration](./public/documentation-images/print2.png)

## Installing and running the project

Before running the project, make sure [Node.js](https://nodejs.org/) is installed. With **Node.js** installed, clone the project, open a terminal in its folder, and run the following commands:

```bash
# Install dependencies
npm install
# Generate the build
npm run build
# Run the project
npm start
```

After that, you can test the application locally on port 3000 or through this [shortcut](http://localhost:3000).
