interface GreetingProps {
  name: string;
}

const Greeting = ({ name }: GreetingProps) => {
  return (
    <p className="greeting">
      Hello, <span className="greeting-name">{name}</span>!
    </p>
  );
};

export default Greeting;
