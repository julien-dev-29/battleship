# GEMINI.md

## Project Overview

This project is a web-based implementation of the classic game "Battleship". It uses HTML, CSS, and JavaScript to create the game interface and logic. The project is built using webpack, and it uses Jest for testing.

The project is structured with a `src` directory containing the main source code, and a `dist` directory for the bundled output. The `src` directory is further divided into `model`, `test`, and `dom.js`, `index.js`, `style.css`, `template.html`, and `utils.js`. The `model` directory contains the core game logic, including the `Gameboard`, `Player`, and `Ship` classes. The `test` directory contains the Jest tests for the game logic.

## Building and Running

To build the project, run the following command:

```bash
npm run build
```

To run the project in development mode, run the following command:

```bash
npm run dev
```

This will start a webpack dev server and open the project in your default browser.

To run the tests, run the following command:

```bash
npm run test
```

## Development Conventions

The project uses a modular architecture, with separate modules for the game logic, DOM manipulation, and utilities. The code is written in ES6 syntax and uses modules to organize the codebase.

The project uses Jest for testing, and the tests are located in the `src/test` directory. The tests are written in a behavior-driven development (BDD) style, with descriptive test names and assertions.

The project uses webpack to bundle the code and its dependencies. The webpack configuration is split into three files: `webpack.common.js`, `webpack.dev.js`, and `webpack.prod.js`. The `webpack.common.js` file contains the common configuration for both development and production builds. The `webpack.dev.js` file contains the configuration for the development build, and the `webpack.prod.js` file contains the configuration for the production build.
