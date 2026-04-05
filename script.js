const url = "http://localhost:3000";

// Add student
async function addStudent() {
  const name = document.getElementById("name").value;
  const company = document.getElementById("company").value;

  if (!name || !company) {
    alert("Fill all fields");
    return;
  }

  await fetch(url + "/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, company })
  });

  document.getElementById("name").value = "";
  document.getElementById("company").value = "";

  loadStudents();
}

// Load students
async function loadStudents() {
  const res = await fetch(url + "/students");
  const data = await res.json();

  const list = document.getElementById("list");
  const count = document.getElementById("count");

  list.innerHTML = "";
  count.innerText = "Total Students: " + data.length;

  data.forEach(item => {
    const row = `
      <tr>
        <td>${item.name}</td>
        <td>${item.company}</td>
        <td>
          <button class="action-btn edit" onclick="editStudent('${item._id}','${item.name}','${item.company}')">Edit</button>
          <button class="action-btn delete" onclick="deleteStudent('${item._id}')">Delete</button>
        </td>
      </tr>
    `;
    list.innerHTML += row;
  });
}

// Delete
async function deleteStudent(id) {
  await fetch(url + "/delete/" + id, { method: "DELETE" });
  loadStudents();
}

// Edit
function editStudent(id, name, company) {
  const newName = prompt("Edit name:", name);
  const newCompany = prompt("Edit company:", company);

  if (newName && newCompany) {
    fetch(url + "/update/" + id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: newName, company: newCompany })
    }).then(() => loadStudents());
  }
}

// Search
function searchStudent() {
  const input = document.getElementById("search").value.toLowerCase();
  const rows = document.querySelectorAll("#list tr");

  rows.forEach(row => {
    const name = row.children[0].innerText.toLowerCase();
    row.style.display = name.includes(input) ? "" : "none";
  });
}

// Auto load
loadStudents()