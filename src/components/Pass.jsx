function Pass({ name, marks, grade }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Marks: {marks}</p>
      <p>Grade: {grade}</p>
      <p style={{ color: 'green' }}>Status: Pass</p>
    </div>
  );
}

export default Pass;
