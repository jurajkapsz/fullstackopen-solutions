import { useState } from "react";

const Button = ({ onClick, label }) => (
  <button onClick={onClick}>{label}</button>
);

const StatisticLine = ({ text, value }) => (
  <tr>
    <th>{text}</th>
    <td>{value}</td>
  </tr>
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
      <table>
        <tbody>
          <StatisticLine text="Good" value={good} />
          <StatisticLine text="Neutral" value={neutral} />
          <StatisticLine text="Bad" value={bad} />
          <StatisticLine text="All" value={total} />
          <StatisticLine text="Average" value={average} />
          <StatisticLine text="Positive" value={`${positive} %`} />
        </tbody>
      </table>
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
