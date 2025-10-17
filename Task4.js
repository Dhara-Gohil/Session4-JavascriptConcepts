class University {
  constructor(name) {
    this.name = name;
    this.departments = [];
  }

  addDepartment(deptName) {
    if (!this.departments.includes(deptName)) {
      this.departments.push(deptName);
      console.log(`${deptName} added.`);
    } else {
      console.log(`${deptName} already exists.`);
    }
  }

  removeDepartment(deptName) {
    const index = this.departments.indexOf(deptName);
    if (index !== -1) {
      this.departments.splice(index, 1);
      console.log(`${deptName} removed.`);
    } else {
      console.log(`${deptName} not found.`);
    }
  }

  showDepartments() {
    console.log(`Departments in ${this.name}:`, this.departments.join(", "));
  }
}


const uni = new University("Tech University");
uni.addDepartment("IT");
uni.addDepartment("CE");
uni.showDepartments();
uni.removeDepartment("CE");
uni.showDepartments();
uni.addDepartment("ICT");
uni.addDepartment("CE");
uni.showDepartments();
