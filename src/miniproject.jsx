import React, { Component } from "react";
const welcome = {
    textAlign: "center",
    color: "purple",
    textShadow: "5px 3px 3px rgba(0,0,0,0.5)",
    fontSize: "70px",
}

function Welcomes() {
    return <h2 style={welcome}>"Welcome to React Learning"</h2>;
}

class Counter extends Component {
    constructor() {
        super();
        this.state = {
            counter: 0
        };
    }
    incrementCounter = () => {
        this.setState({ counter: this.state.counter + 1 });
    };

    render() {
        return (
            <div>
                <h2>Counter Value: {this.state.counter}</h2>
                <button onClick={this.incrementCounter}>Increment</button>
            </div>
        );
    }
}

function Showtext() {
    const World = true;
    return (
        <div>
            {World && <h3>"Hello, World"</h3>};
        </div>
    );
}

class Clock extends Component {
  constructor() {
    super();
    this.state = {
      time: new Date().toLocaleTimeString()
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({
        time: new Date().toLocaleTimeString()
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return (
      <div>
        <h2>Current Time: {this.state.time}</h2>
      </div>
    );
  }
}



export default Welcomes;
export { Counter, Showtext, Clock };