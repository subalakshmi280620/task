import "./task.css";
import React, { Component } from "react";
const counter={
    color:"red",
    fontSize:"30px",
    textAlign:"center",
    backgroundColor:"green",
}

const Welcome=()=>{
    return <h1>"Welcome to React!"</h1>;
};

function Statictext(){
    return <p>"Learning React is fun!"</p>;
};

function Message1(){
    return <p>"This is a First Message"</p>;
};

function Message2(){
    return <p>"This is a Second Message"</p>;
};

function Message3(){
    return <p>"This is a thri message"</p>
}

class HelloClass extends Component {
  render() {
    return <h2>Hello from Class Component!</h2>;
  }
}

class FirstMessage extends Component {
  render() {
    return <h2 className="component">This is the First Class Component Message.</h2>;
  }
}

class SecondMessage extends Component {
  render() {
    return <h2>This is the Second Class Component Message.</h2>;
  }
}

class CounterClass extends Component {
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
        <h2 style={counter}>Counter Value: {this.state.counter}</h2>
         <button onClick={this.incrementCounter}>Increment</button> 
      </div>
    );
  }
}

function ConditionalMessage() {
  const isCool = true; // change to false to hide the message

  return (
    <div>
      {isCool && <h2>React is Cool!</h2>}
    </div>
  );
}
function ChildComponent() {
  return <h3>I am the Child Component</h3>;
}

function ParentComponent() {
  return (
    <div>
      <h2>I am the Parent Component</h2>
      <ChildComponent />   {/* Nested Component */}
    </div>
  );
}

class LifecycleDemo extends Component {
  componentDidMount() {
    console.log("Component has been mounted!");
  }

  render() {
    return <h2>Lifecycle Method Example</h2>;
  }
}


export default Welcome;
export {Statictext};
export {Message1, Message2, Message3};
export {HelloClass,ParentComponent,LifecycleDemo};
export { FirstMessage, SecondMessage, CounterClass,ConditionalMessage};
