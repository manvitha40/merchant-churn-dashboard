function Recommendations({ recommendations = [] }) {
  return (
    <section className="info-card">
      <h3>Recommended Actions</h3>

      {recommendations.length > 0 ? (
        <ul className="info-list">
          {recommendations.map((recommendation, index) => (
            <li key={index}>{recommendation}</li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">
          No recommendations at this time.
        </p>
      )}
    </section>
  );
}

export default Recommendations;