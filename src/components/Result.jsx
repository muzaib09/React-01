import Pass from './Pass.jsx';
import Fail from './Fail.jsx';

function getGrade(marks) {
  if (marks >= 90) return 'A';
  if (marks >= 80) return 'B';
  if (marks >= 70) return 'C';
  if (marks >= 60) return 'D';
  if (marks >= 50) return 'E';
  return 'F';
}

function Result({ student }) {
  const { name, marks } = student;
  const grade = getGrade(marks);

  return marks >= 50 ? (
    <Pass name={name} marks={marks} grade={grade} />
  ) : (
    <Fail name={name} marks={marks} grade={grade} />
  );
}

export default Result;
