// Define the type for the component's props
interface GreetingProps {
  name: string;
}

// Use the props interface to type the destructured parameter
const Greeting = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
