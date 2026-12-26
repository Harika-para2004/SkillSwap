const steps = [
  ["Pick your skills", "Choose one thing you can teach and one thing you want to learn."],
  ["Post your swap", "Add your name so a future partner knows who they're learning with."],
  ["Meet and trade", "Agree on a time and place, then take turns teaching. An hour each is a good start."],
];

export default function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="wrap">
        <h2>How a swap works</h2>
        <ol className="steps">
          {steps.map(([title, text], index) => (
            <li key={title}>
              <h3>{index + 1}. {title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
