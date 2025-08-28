import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getQuizQuestions, submitQuiz } from "../api";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    getQuizQuestions().then(res => setQuestions(res.data));
  }, []);

  if (!questions.length) return <p>Loading...</p>;

  const q = questions[current];

  const handleNext = () => {
    if (current < questions.length - 1) setCurrent(current + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    const res = await submitQuiz({ answers });
    navigate("/result", { state: { result: res.data } });
  };

  return (
    <div>
      <h2>Question {current + 1}/{questions.length}</h2>
      <p>{q.questionText}</p>
      {q.options.map(opt => (
        <div key={opt}>
          <input
            type="radio"
            name={q._id}
            value={opt}
            checked={answers[q._id] === opt}
            onChange={() => setAnswers({ ...answers, [q._id]: opt })}
          />
          <label>{opt}</label>
        </div>
      ))}
      <button onClick={handleNext}>{current === questions.length - 1 ? "Submit" : "Next"}</button>
    </div>
  );
}
