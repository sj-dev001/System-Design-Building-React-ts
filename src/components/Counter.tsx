import { Component } from 'react';

// Define the type for the component's state
interface CounterState {
  count: number;
}

// Define props type (empty for now, but needed for the generic)
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface CounterProps {}

// Pass both prop and state types to the Component generic
class Counter extends Component<CounterProps, CounterState> {
  // Initialize state with the correct type
  state: CounterState = {
    count: 0,
  };

  // Method to increment the count
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
