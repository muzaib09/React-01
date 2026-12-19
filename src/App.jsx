import students from "./data/students.js";
import Result from "./components/Result.jsx";

function App() {
  return (
    <div>
      <h1>Students Results</h1>
      <hr />
      {students.map((student) => (
        <div key={student.id}>
          <Result student={student} />
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;
