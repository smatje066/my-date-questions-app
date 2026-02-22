import QuestionList from "./components/QuestionList";

function App() {
  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-100">
      <div className="max-w-xl w-full bg-white rounded shadow-md">
        <header className="bg-blue-600 text-white p-4 rounded-t">
          <h1 className="text-lg font-bold">Date‑vragen app</h1>
        </header>
        <main className="p-4">
          <QuestionList />
        </main>
      </div>
    </div>
  );
}

export default App;
