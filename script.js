// Sare students is array mein rahenge
let students = [];
let editRoll = null;   // null matlab naya student add ho raha hai

const $ = id => document.getElementById(id);

// Array ko table mein dikhana
function render() {
  const text = $("search").value.toLowerCase();

  // filter: search
  const shown = students.filter(s =>
    s.name.toLowerCase().includes(text) || String(s.roll).includes(text)
  );

  $("list").innerHTML = "";

  // forEach: har student ki ek row
  shown.forEach(s => {
    const row = $("list").insertRow();
    const result = s.marks >= 40 ? "Pass" : "Fail";

    [s.roll, s.name, s.course, s.marks, result].forEach(value => {
      row.insertCell().textContent = value;
    });
    row.cells[4].className = result.toLowerCase();

    const actions = row.insertCell();
    actions.append(
      makeButton("Edit", () => editStudent(s.roll)),
      makeButton("Delete", () => deleteStudent(s.roll), "delete")
    );
  });

  if (shown.length === 0) {
    const cell = $("list").insertRow().insertCell();
    cell.colSpan = 6;
    cell.textContent = "Koi student nahi mila.";
  }

  showStats();
}

function makeButton(label, onClick, className = "") {
  const button = document.createElement("button");
  button.textContent = label;
  button.className = className;
  button.onclick = onClick;
  return button;
}

// reduce: total, average, topper
function showStats() {
  if (students.length === 0) {
    $("stats").textContent = "Total students: 0";
    return;
  }
  const sum = students.reduce((total, s) => total + s.marks, 0);
  const topper = students.reduce((best, s) => s.marks > best.marks ? s : best);
  $("stats").textContent =
    `Total: ${students.length} | Average: ${(sum / students.length).toFixed(1)} | Topper: ${topper.name}`;
}

// Add ya update
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const student = {
    roll: Number($("roll").value),
    name: $("name").value.trim(),
    course: $("course").value.trim(),
    marks: Number($("marks").value)
  };

  if (!student.name || !student.course) {
    $("message").textContent = "Name aur course likhna zaroori hai.";
    return;
  }
  // some: duplicate roll number check
  if (students.some(s => s.roll === student.roll && s.roll !== editRoll)) {
    $("message").textContent = "Ye roll number pehle se maujood hai.";
    return;
  }

  if (editRoll === null) {
    students.push(student);                                   // push: add
  } else {
    const index = students.findIndex(s => s.roll === editRoll);
    students[index] = student;                                // update
  }
  resetForm();
  render();
});

function editStudent(roll) {
  const s = students.find(s => s.roll === roll);              // find
  ["roll", "name", "course", "marks"].forEach(key => $(key).value = s[key]);
  editRoll = roll;
  $("saveBtn").textContent = "Update student";
  $("message").textContent = "Upar form mein data badlo, phir Update student dabao.";
  $("form").scrollIntoView({ behavior: "smooth" });
  $("name").focus();
}

function deleteStudent(roll) {
  const index = students.findIndex(s => s.roll === roll);
  students.splice(index, 1);                                  // splice: remove
  if (editRoll === roll) resetForm();
  render();
}

function resetForm() {
  $("form").reset();
  $("message").textContent = "";
  $("saveBtn").textContent = "Add student";
  editRoll = null;
}

$("search").addEventListener("input", render);

// sort: zyada marks pehle
$("sortBtn").addEventListener("click", () => {
  students.sort((a, b) => b.marks - a.marks);
  render();
});

render();