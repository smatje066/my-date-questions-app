import { useState } from "react";

export default function AnswerForm({ question, onAnswer }) {
  const [answer, setAnswer] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!answer.trim()) return;
    onAnswer(question, answer);
    setAnswer("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-2">
      <input
        type="text"
        placeholder={`Antwoord op: "${question}"`}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="w-full p-2 border rounded"
      />
      <button
        type="submit"
        className="mt-1 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Antwoord opslaan
      </button>
    </form>
  );
}
