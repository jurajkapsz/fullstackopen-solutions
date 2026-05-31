const Header = (props) => {
  return <h1>{props.course}</h1>;
};

const Part = (props) => {
  const { name, exercises } = props.part;

  return (
    <p>
      {name} {exercises}
    </p>
  );
};

const Content = (props) => {
  const [part1, part2, part3] = props.parts;

  return (
    <div>
      <Part part={part1} />
      <Part part={part2} />
      <Part part={part3} />
    </div>
  );
};

const Total = (props) => {
  const exercises = props.parts.map((part) => part.exercises);

  return (
    <p>Number of exercises {exercises[0] + exercises[1] + exercises[2]}</p>
  );
};

const App = () => {
  const course = {
    name: "Half Stack application development",
    parts: [
      {
        name: "Fundamentals of React",
        exercises: 10,
      },
      {
        name: "Using props to pass data",
        exercises: 7,
      },
      {
        name: "State of a component",
        exercises: 14,
      },
    ],
  };

  return (
    <div>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  );
};

export default App;
