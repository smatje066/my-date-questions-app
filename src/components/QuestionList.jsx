import { useState, useEffect } from "react";
import QuestionForm from "./QuestionForm";
import AnswerForm from "./AnswerForm";

const STORAGE_KEY = "date-questions-data";

export default function QuestionList() {
  const [questions, setQuestions] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setQuestions(JSON.parse(saved));
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
  }, [questions]);

  const addQuestion = (q) => {
    setQuestions([...questions, { text: q, answers: [] }]);
  };

  const addAnswer = (questionText, answer) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.text === questionText
          ? { ...q, answers: [...q.answers, answer] }
          : q
      )
    );
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-2">Vragen & antwoorden</h2>

      <QuestionForm onAdd={addQuestion} />

      {questions.map((q, idx) => (
        <div key={idx} className="border p-3 my-2 rounded bg-white shadow">
          <p className="font-medium">{q.text}</p>
          <AnswerForm question={q.text} onAnswer={addAnswer} />
          {q.answers.length > 0 && (
            <ul className="mt-2 list-disc list-inside">
              {q.answers.map((a, i) => (
                <li key={i} className="text-gray-700">{a}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
