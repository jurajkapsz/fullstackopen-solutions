const Header = ({ title }) => {
  return <h2>{title}</h2>;
};

const Part = ({ part }) => {
  const { name, exercises } = part;

  return (
    <p>
      {name} {exercises}
    </p>
  );
};

const Content = ({ parts }) => {
  return parts.map((part) => <Part key={part.id} part={part} />);
};

const Total = ({ parts }) => {
  const exercises = parts.reduce((sum, part) => sum + part.exercises, 0);

  return (
    <p>
      <strong>Total of {exercises} exercises</strong>
    </p>
  );
};

const Course = ({ course }) => {
  return (
    <article>
      <Header title={course.name} />
      <Content parts={course.parts} />
      <footer>
        <Total parts={course.parts} />
      </footer>
    </article>
  );
};

export default Course;
