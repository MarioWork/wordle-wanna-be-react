# Wordle Wanna Be

A small [Wordle](https://www.nytimes.com/games/wordle/index.html) clone in React: guess the five letter word in six tries.

**[Play the live demo](https://mariowork.github.io/wordle-wanna-be-react/)**

![A game in progress, with green, yellow and grey letters above the keyboard](docs/screenshots/game.webp)

## Features

- A random word each game, from a small built-in list.
- Green for the right spot, yellow for the wrong spot, grey for not in the word.
- Repeated letters are coloured as in the real game.
- Play with your own keyboard or the one on the screen.

## Built with

React 19, TypeScript, styled-components and Vite, tested with Vitest and Testing Library.

## Run it

Needs Node 26 and Yarn 1.

```bash
git clone https://github.com/MarioWork/wordle-wanna-be-react.git
cd wordle-wanna-be-react
yarn
yarn dev
```

## License

[MIT](LICENSE)
