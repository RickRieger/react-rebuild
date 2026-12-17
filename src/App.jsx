//import React, and Component from react (destructuring)
import React, { Component } from "react";
import "./App.css";

//"extends" means it's inheriting from the parent class, Component
export class App extends Component {
  constructor(props) {
    super(props);
    //state is an object; don't change it directly, only with setState
    this.state = {
      count: 0,
    };
  }

  //setState with a function gets the latest count, so quick clicks
  //all add up
  addCount = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  minusCount = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };

  //calling render and returning code
  render() {
    return (
      <main className="counter">
        <h1>Counter</h1>
        <div className="count" aria-live="polite">
          Count: {this.state.count}
        </div>
        <div className="buttons">
          <button onClick={this.minusCount} aria-label="Minus one">
            -
          </button>
          <button onClick={this.addCount} aria-label="Plus one">
            +
          </button>
        </div>
      </main>
    );
  }
}

export default App;
