"use-strict";

let students = [];

window.onload = () => {
    const stored = localStorage.getItem("students");
    if(stored) {
        students = JSON.parse(stored);
        displayStudents();
        updateAverage();
    }
};

const addStudent = () => {
    const name = document.getElementById("nameInput").value.trim();
    if(name === "" ) {
        alert("Debes capturar un nombre valido");
        return;
    }

    const grade = parseFloat(document.getElementById("gradeInput").value.trim());
    if (grade > 100 || grade < 0) {
        alert("Debes de capturar una calificacion valida");
        return;
    }

    const status = grade >= 70 ? "Passed" : "Failed";
    const student = { name, grade, status };
    students.push(student);
    displayStudents();
    updateAverage();
    saveToLocalStorage();
    document.getElementById("nameInput").value = "";
    document.getElementById("gradeInput").value = "";
};

const displayStudents = () => {
    const list = document.getElementById("studentList");
    list.innerHTML = ``;

    for(let i = 0; i < students.length; i++) {
        const li = document.createElement("li");
        li.innerHTML = `
  <p class="${students[i].status === "Passed" ? "passed" : "failed"}">
    ${students[i].name} | ${students[i].grade}
  </p>
`;
        list.appendChild(li);
    }

};

const updateAverage = () => {
    if (students.lenght === 0) {
        document.getElementById("averageDisplay").textContent = `Àverage Grade:
        `;
        return;
    }

    let total = 0;
    for (let i = 0; i < students.length; i++) {
        total = total + students[i].grade;
    }

    let average = total / students.length;
    document.getElementById("averageDisplay").textContent = `Àverage Grade: ${average.toFixed(2)}`;
};

const saveToLocalStorage = () => {
    localStorage.setItem("students", JSON.stringify(students));
}; 

const resetAll = () => {
    const ok = confirm("¿Estas seguro que quieres borrar toda la lista?");
    if (!ok) return;

    students = [];
    localStorage.removeItem("students");
    displayStudents();
    updateAverage();
};

const seedDemo = () => {
    students = [
        {name: "Ana", grade: 100, status:"passed"},
        {name: "Luis", grade: 67, status:"failed"},
        {name: "Martha", grade: 40, status:"failed"},
    ];
    displayStudents();
    updateAverage();
    saveToLocalStorage();
};