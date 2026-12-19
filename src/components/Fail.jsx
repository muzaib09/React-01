function Fail({ name, marks, grade }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Marks: {marks}</p>
      <p>Grade: {grade}</p>
      <p style={{ color: 'red' }}>Status: Fail</p>
    </div>
  );
}

export default Fail;
