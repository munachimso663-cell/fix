let employees = JSON.parse(localStorage.getItem("employees")) || [];

let editingId = null;

const EmployeeList = document.getElementById("employeeList");

const EmployeesForm = document.getElementById("EmployeesForm");
const NameInput = document.getElementById("nameInput");
const AgeInput = document.getElementById("ageInput");
const SalaryInput = document.getElementById("salaryInput");
const DepartmentInput = document.getElementById("departmentInput");
const Errmsg = document.getElementById("errmsg");

const particularEmployee = document.getElementById("particularEmployee");

const searchForm = document.getElementById("searchForm");
const searchBar = document.getElementById("searchBar");

const engineeringBtn = document.getElementById("engineering-btn");
const marketingBtn = document.getElementById("marketing-btn");
const designBtn = document.getElementById("design-btn");

function saveEmployee(employees){
  localStorage.setItem("employees", JSON.stringify (employees))
}


// render
function renderEmployees(employees) {
  EmployeeList.innerHTML = "";

  employees.forEach((employee) => {
    const li = document.createElement("li");
    li.innerHTML = 
    `<h2>${employee.name}</h2>
    <h3>${employee.age}</h3>
    <h3>${employee.salary}</h3>
    <h3>${employee.department}</h3>
    <button onclick="deleteEmployee(${employee.id})">Delete</button>
    <button onclick="editEmployee(${employee.id})">edit</button>

    `;

    EmployeeList.appendChild(li);
  });
}

renderEmployees(employees);

// add employees

function addEmployee(name, age, salary, department) {
  const newEmployee = {
    name,
    age,
    salary,
    department,
    id: Date.now(),
  };

  employees.push(newEmployee);
  renderEmployees(employees);

  saveEmployee(employees)
}

EmployeesForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const Name = NameInput.value;
  const Age = AgeInput.value;
  const Salary = SalaryInput.value;
  const Department = DepartmentInput.value;

  if(Name === "" || Age === "" || Salary ===  "" || Department === ""){
    Errmsg.textContent = "fill in all"
    return
  }else{
    Errmsg.textContent = ""
  }

  if (editingId !== null) {
    employees = employees.map((employee) => {
      if (editingId === employee.id) {
        return {
          ...employee,
          name: Name,
          age: Age,
          salary: Salary,
          department: Department,
        };
      }

      return employee;
    });
  } else {
    addEmployee(Name, Age, Salary, Department);
  }

  renderEmployees(employees);
  EmployeesForm.reset();
  editingId = null;
});

function deleteEmployee(id) {
  employees = employees.filter((employee) => employee.id !== id);
  renderEmployees(employees);

  saveEmployee(employees)
}

function findEmployee(name) {
  const employee = employees.find(
    (employee) => employee.name.toLowerCase() === name.toLowerCase(),
  );


  if (employee) {
    particularEmployee.textContent = `found employee: ${employee.name}`;
  } else {
    particularEmployee.textContent = "employee not found";
  }

  console.log(employee);
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = searchBar.value;
  findEmployee(name);

  searchForm.reset();
});

function filterByDepartment(department) {
  const filteredEmployees = employees.filter(
    (employee) =>
      employee.department.toLowerCase() === department.toLowerCase(),
  );

  renderEmployees(filteredEmployees);
}

engineeringBtn.addEventListener("click", () => {
  filterByDepartment("engineering");
});

marketingBtn.addEventListener("click", () => {
  filterByDepartment("marketing");
});

designBtn.addEventListener("click", () => {
  filterByDepartment("design");
});

// edit

function editEmployee(id) {
  const employee = employees.find((employee) => employee.id === id);
  editingId = employee.id;

  NameInput.value = employee.name;
  AgeInput.value = employee.age;
  SalaryInput.value = employee.salary;
  DepartmentInput.value = employee.department;
}

// const fruit = ["mango", "onion"];

// const newFruit = [...fruit, "pear"];

// console.log(newFruit);
console.log(employees);
