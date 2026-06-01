import { useState } from "react";

const Button = ({ onClick, label }) => (
  <button onClick={onClick}>{label}</button>
);

const Statistics = ({ good, neutral, bad }) => {
  const total = good + neutral + bad;
  const average = (good * 1 + neutral * 0 + bad * -1) / total || 0;
  const positive = (good / total) * 100 || 0;

  const heading = <h2>Statistics</h2>;

  if (!total)
    return (
      <>
        {heading}
        <p>No feedback given</p>
      </>
    );

  return (
    <>
      {heading}
      <ul>
        <li>Good: {good}</li>
        <li>Neutral: {neutral}</li>
        <li>Bad: {bad}</li>
        <li>All: {total}</li>
        <li>Average: {average}</li>
        <li>Positive: {positive} %</li>
      </ul>
    </>
  );
};

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <>
      <h1>Unicafe</h1>

      <h2>Give Feedback</h2>

      <div>
        <Button label="Good" onClick={() => setGood((prev) => prev + 1)} />
        <Button
          label="Neutral"
          onClick={() => setNeutral((prev) => prev + 1)}
        />
        <Button label="Bad" onClick={() => setBad((prev) => prev + 1)} />
      </div>

      <Statistics good={good} neutral={neutral} bad={bad} />
    </>
  );
};

export default App;
