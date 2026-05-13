import { Component } from 'react';

interface CounterState {
  count: number;
}

interface CounterProps {}

class Counter extends Component<CounterProps, CounterState> {
  state: CounterState = {
    count: 0,
  };

  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = (): void => {
    this.setState({ count: this.state.count - 1 });
  };

  reset = (): void => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div>
        <div className="counter-display">
          <p className="counter-label">Current Count</p>
          <p className="counter-value">{this.state.count}</p>
        </div>
        <div className="counter-actions">
          <button className="btn" onClick={this.decrement}>
            − Decrement
          </button>
          <button className="btn btn-primary" onClick={this.increment}>
            + Increment
          </button>
          <button className="btn" onClick={this.reset}>
            Reset
          </button>
        </div>
      </div>
    );
  }
}

export default Counter;
