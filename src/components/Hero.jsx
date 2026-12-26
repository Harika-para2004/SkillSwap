import { useState } from "react";
import { skills } from "../skills.js";

function SkillSelect({ id, value, onChange }) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} required>
      <option value="">choose a skill</option>
      {skills.map((s) => <option key={s.name}>{s.name}</option>)}
    </select>
  );
}

export default function Hero({ onStart }) {
  const [teach, setTeach] = useState("");
  const [learn, setLearn] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onStart({ teach, learn });
  }

  return (
    <div className="hero" id="home">
      <div className="wrap">
        <h1>Teach what you know. Learn what you don't.</h1>
        <p>SkillSwap is a place for students to trade skills. Help a classmate with something you're good at, and find something new you want to learn. The currency is your time, not money.</p>
        <form className="swap" onSubmit={handleSubmit}>
          <label htmlFor="q-teach">I can teach</label>
          <SkillSelect id="q-teach" value={teach} onChange={setTeach} />
          <label htmlFor="q-learn">and I want to learn</label>
          <SkillSelect id="q-learn" value={learn} onChange={setLearn} />
          <button className="btn">Start my swap</button>
        </form>
      </div>
    </div>
  );
}
