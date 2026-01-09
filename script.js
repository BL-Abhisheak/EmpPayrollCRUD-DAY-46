const form = document.getElementById("payrolldataform");
const editIndex = localStorage.getItem("editIndex");

document.addEventListener("DOMContentLoaded", loadEditData);

form.addEventListener("submit", e => {
    e.preventDefault();

    const employee = {
        name: ipname.value,
        profile: document.querySelector("input[name='profile']:checked")?.value,
        gender: document.querySelector("input[name='gender']:checked")?.value,
        departments: [...document.querySelectorAll("input[type='checkbox']:checked")].map(d => d.value),
        salary: salary.value,
        startDate: `${day.value} ${month.value} ${year.value}`
    };

    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    if (editIndex !== null) {
        employees[editIndex] = employee;
        localStorage.removeItem("editIndex");
    } else {
        employees.push(employee);
    }

    localStorage.setItem("employees", JSON.stringify(employees));
    window.location = "empl-display.html";
});

function loadEditData() {
    if (editIndex === null) return;

    const emp = JSON.parse(localStorage.getItem("employees"))[editIndex];
    ipname.value = emp.name;
    salary.value = emp.salary;

    document.querySelector(`input[value="${emp.profile}"]`).checked = true;
    document.querySelector(`input[value="${emp.gender}"]`).checked = true;

    emp.departments.forEach(d => {
        document.querySelector(`input[value="${d}"]`).checked = true;
    });
}
