import Welcome, { Statictext, HelloClass, FirstMessage, SecondMessage, CounterClass, ConditionalMessage, ParentComponent, LifecycleDemo } from "./task";
import { Message1, Message2, Message3 } from "./task";
import Welcomes, {Counter, Showtext, Clock} from "./miniproject";


function App() { 
  return (
    <div>
      <Welcome />
      <Statictext />
      <Message1 />
      <Message2 />
      <Message3 />
      <HelloClass />
      <FirstMessage />
      <SecondMessage />
      <CounterClass />
      <ConditionalMessage />
      <ParentComponent />
      <LifecycleDemo />
      <Welcomes />
      <Counter />
      <Showtext />
      <Clock />
    </div>
  );
}

export default App;