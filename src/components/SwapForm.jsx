import { useState } from "react";
import { skills } from "../skills.js";
import { useStoredState } from "../useStoredState.js";

const fields = [
  { id: "name", label: "Your name", required: "Enter your name.", max: 50 },
  { id: "teach", label: "Skill you can teach", required: "Enter a skill you can teach.", max: 60 },
  { id: "learn", label: "Skill you want to learn", required: "Enter a skill you want to learn.", max: 60 },
];

function validate(values) {
  const errors = {};
  fields.forEach((f) => {
    if (!values[f.id]) errors[f.id] = f.required;
  });
  if (!errors.learn && values.teach.toLowerCase() === values.learn.toLowerCase()) {
    errors.learn = "Choose a different skill from the one you teach.";
  }
  return errors;
}

export default function SwapForm({ draft, setDraft }) {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [swaps, setSwaps] = useStoredState("skillswap-swaps", []);

  function handleChange(id, value) {
    setDraft({ ...draft, [id]: value });
    setErrors({ ...errors, [id]: undefined });
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const values = { name: draft.name.trim(), teach: draft.teach.trim(), learn: draft.learn.trim() };
    const found = validate(values);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      setMessage("");
      document.getElementById(firstBad).focus();
      return;
    }
    setSwaps([{ ...values, id: Date.now() }, ...swaps].slice(0, 5));
    setMessage(`Thanks, ${values.name}! Your swap is posted: you'll teach ${values.teach} and learn ${values.learn}.`);
    setDraft({ name: "", teach: "", learn: "" });
  }

  return (
    <section className="join" id="join">
      <div className="wrap">
        <div>
          <h2>Post your swap</h2>
          <p>Tell us what you can offer and what you're after. This is a demo, so your entry is saved only in this browser and isn't sent to anyone.</p>
          {swaps.length > 0 && (
            <>
              <ul className="mine" aria-label="Your saved swaps">
                {swaps.map((s) => (
                  <li key={s.id}>{s.name} teaches {s.teach} and wants to learn {s.learn}.</li>
                ))}
              </ul>
              <button type="button" className="link" onClick={() => { setSwaps([]); setMessage(""); }}>Remove my saved swaps</button>
            </>
          )}
        </div>
        <form className="form" onSubmit={handleSubmit} noValidate>
          {fields.map((f) => (
            <div key={f.id}>
              <label htmlFor={f.id}>{f.label}</label>
              <input
                id={f.id}
                maxLength={f.max}
                list={f.id === "name" ? undefined : "skill-list"}
                autoComplete={f.id === "name" ? "name" : "off"}
                value={draft[f.id]}
                onChange={(e) => handleChange(f.id, e.target.value)}
                aria-invalid={Boolean(errors[f.id])}
                aria-describedby={`${f.id}-error`}
              />
              <p className="err" id={`${f.id}-error`}>{errors[f.id]}</p>
            </div>
          ))}
          <datalist id="skill-list">
            {skills.map((s) => <option key={s.name} value={s.name} />)}
          </datalist>
          <button className="btn">Post swap</button>
          <p className="done" role="status">{message}</p>
        </form>
      </div>
    </section>
  );
}
