export const skills = [
  { name: "Web development", category: "Tech", description: "Build your first web page with HTML, CSS and JavaScript." },
  { name: "Python programming", category: "Tech", description: "Write small programs that automate boring tasks." },
  { name: "Graphic design", category: "Creative", description: "Make posters and social posts with clear layout, colour and type." },
  { name: "Video editing", category: "Creative", description: "Cut, caption and add sound to turn raw clips into a finished video." },
  { name: "Photography", category: "Creative", description: "Understand light and framing using the camera you already have." },
  { name: "Public speaking", category: "Communication", description: "Plan a talk, steady your nerves and speak with confidence." },
  { name: "Spoken English", category: "Communication", description: "Practise everyday conversation in a relaxed, friendly setting." },
  { name: "Excel and spreadsheets", category: "Study and career", description: "Sort data, use formulas and make charts for projects." },
  { name: "Resume writing", category: "Study and career", description: "Describe your projects and strengths clearly for internships." },
  { name: "Guitar basics", category: "Hobbies", description: "Learn your first chords and play along to a simple tune." },
];

export const categories = ["All", ...new Set(skills.map((s) => s.category))];
