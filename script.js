const gradePoints = {
  "O": 10,
  "A+": 9,
  "A": 8,
  "B+": 7,
  "B": 6,
  "C": 5
};

let semesterCount = 0;

/* TAB SWITCH */
function showTab(tab, btn) {
  document.getElementById("upload").classList.add("hidden");
  document.getElementById("manual").classList.add("hidden");
  document.getElementById(tab).classList.remove("hidden");

  document.querySelectorAll(".tabs button")
    .forEach(b => b.classList.remove("active"));

  btn.classList.add("active");
}

/* ADD SEMESTER */
function addSemester() {
  semesterCount++;

  const html = `
    <div class="semester-box">
      <h3>Semester ${semesterCount}</h3>

      <table>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Credits</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody id="sem-${semesterCount}">
          <tr>
            <td><input type="text" placeholder="Subject"></td>
            <td><input type="number" min="0"></td>
            <td>
              <select>
                <option>O</option>
                <option>A+</option>
                <option>A</option>
                <option>B+</option>
                <option>B</option>
                <option>C</option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>

      <button class="secondary" onclick="addSubject(${semesterCount})">➕ Add Subject</button>
    </div>
  `;

  document.getElementById("semesters").insertAdjacentHTML("beforeend", html);
}

/* ADD SUBJECT */
function addSubject(sem) {
  const row = `
    <tr>
      <td><input type="text" placeholder="Subject"></td>
      <td><input type="number" min="0"></td>
      <td>
        <select>
          <option>O</option>
          <option>A+</option>
          <option>A</option>
          <option>B+</option>
          <option>B</option>
          <option>C</option>
        </select>
      </td>
    </tr>
  `;
  document.getElementById(`sem-${sem}`).insertAdjacentHTML("beforeend", row);
}

/* CALCULATE GPA & CGPA */
function calculateAll() {
  let totalCredits = 0;
  let totalPoints = 0;
  let lines = [];

  for (let s = 1; s <= semesterCount; s++) {
    const rows = document.querySelectorAll(`#sem-${s} tr`);
    let semCredits = 0;
    let semPoints = 0;

    rows.forEach(r => {
      const c = Number(r.children[1].children[0].value);
      const g = r.children[2].children[0].value;
      if (c > 0) {
        semCredits += c;
        semPoints += c * gradePoints[g];
      }
    });

    if (semCredits > 0) {
      const gpa = (semPoints / semCredits).toFixed(2);
      lines.push(`Semester ${s} GPA: ${gpa}`);
      totalCredits += semCredits;
      totalPoints += semPoints;
    }
  }

  if (totalCredits === 0) {
    alert("Please enter credits and grades");
    return;
  }

  const cgpa = (totalPoints / totalCredits).toFixed(2);
  lines.push(`Final CGPA: ${cgpa}`);

  showResult(lines, cgpa);
}

/* SHOW RESULT */
function showResult(lines, cgpa) {
  document.getElementById("output").innerHTML = `
    ${lines.map(l => `<h3>${l}</h3>`).join("")}
    <h2>🎓 CGPA: ${cgpa}</h2>
    <button class="primary" onclick='downloadPDF(${JSON.stringify(lines)})'>
      📥 Download Result as PDF
    </button>
  `;
}

/* DOWNLOAD PDF */
function downloadPDF(lines) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("GPA & CGPA Result", 20, 20);

  let y = 40;
  doc.setFontSize(12);
  lines.forEach(line => {
    doc.text(line, 20, y);
    y += 10;
  });

  doc.text("Done by Gulu Gulae", 20, y + 10);
  doc.save("GPA_CGPA_Result.pdf");
}
