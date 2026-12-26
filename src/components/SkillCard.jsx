export default function SkillCard({ skill, onPick }) {
  return (
    <article className="card">
      <h3>{skill.name}</h3>
      <p>{skill.description}</p>
      <span className="tag">{skill.category}</span>
      <div className="actions">
        <button type="button" className="btn ghost" aria-label={`Learn this: ${skill.name}`} onClick={() => onPick({ learn: skill.name })}>
          Learn this
        </button>
        <button type="button" className="btn ghost" aria-label={`Teach this: ${skill.name}`} onClick={() => onPick({ teach: skill.name })}>
          Teach this
        </button>
      </div>
    </article>
  );
}
