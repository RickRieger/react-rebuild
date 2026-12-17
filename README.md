# React Rebuild: Counter

[![Test and deploy](https://github.com/RickRieger/react-rebuild/actions/workflows/deploy.yml/badge.svg)](https://github.com/RickRieger/react-rebuild/actions/workflows/deploy.yml)

**Live: [rickrieger.github.io/react-rebuild](https://rickrieger.github.io/react-rebuild/)**

A counter with **+** and **−** buttons. After our first React class at the **Code Immersives** bootcamp in New York City (**June 2021**), I rebuilt the class's counter from memory, to check that I could write a class component on my own. That's why the project was first named "all-by-myself".

## How it works

[`App.jsx`](src/App.jsx) is one class component. It keeps the count in `state`, and each button calls a method that changes it with `setState`. React then draws the page again with the new count.

```jsx
constructor(props) {
  super(props);
  this.state = { count: 0 };
}

addCount = () => {
  this.setState((prevState) => ({ count: prevState.count + 1 }));
};
```

`addCount` and `minusCount` are arrow functions, so `this` still means the component when a button calls them.

## Run it

```bash
npm ci
npm start       # http://localhost:3000
npm test        # expected: 1 passing
npm run build   # the finished page, in dist/
```

The test in [`App.test.jsx`](src/App.test.jsx) uses **Vitest** and **React Testing Library** to click the buttons and check the count. **GitHub Actions** runs it on every push, and publishes the page on GitHub Pages only if it passes.

## Cleanup log

### 2026-12-17

My one commit, on June 10, 2021, held the counter. This cleanup tidies it, moves the build to Vite, and puts it online.

**1. The counter**

*Why:*

- `App.js` imported `findAllByAltText` from the testing library and never used it; the app shouldn't depend on test tools, so it's gone
- the buttons now use `setState` with a function of the previous state, so quick clicks all count:

  ```jsx
  // before
  this.setState({ count: this.state.count + 1 });

  // after
  this.setState((prevState) => ({ count: prevState.count + 1 }));
  ```

- `App.css` held Create React App's starter styles, which nothing used; it now styles the counter, and the inline styles moved there
- the page has a heading, and bigger buttons with names a screen reader can read ("Plus one", "Minus one")
- I kept my comments, and reworded "don't touch this, state is an object" to say what it meant: change state only with `setState`

**2. Create React App to Vite**

*Why:* Create React App is no longer maintained, and `react-scripts` 4 doesn't build on current Node. `npm audit` reported 219 advisories (20 critical), nearly all in its build tools. I moved the build to **Vite**, the usual replacement:

- `App.js` is now `App.jsx`, and `index.html` moved to the project root
- React went from 17 to 18 (`createRoot`)
- the package name is `react-rebuild`, matching the repo

Now 0 advisories.

**3. Test, live page, README**

*Why:* the test and the GitHub Actions workflow that publishes the page are new. This README replaces Create React App's, which described commands for a setup the project no longer uses.
