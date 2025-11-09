const employees = [
  { id: 1, name: "Ahmed", department: "Sales", salary: 8500, experience: 5, performance: 4.7, isActive: true },
  { id: 2, name: "Sara", department: "Marketing", salary: 9200, experience: 3, performance: 4.1, isActive: false },
  { id: 3, name: "Omar", department: "IT", salary: 12500, experience: 6, performance: 4.8, isActive: true },
  { id: 4, name: "Laila", department: "Sales", salary: 7800, experience: 2, performance: 3.9, isActive: true },
  { id: 5, name: "Mostafa", department: "IT", salary: 14000, experience: 8, performance: 4.9, isActive: true },
  { id: 6, name: "Heba", department: "HR", salary: 6900, experience: 4, performance: 4.3, isActive: false },
  { id: 7, name: "Khaled", department: "Marketing", salary: 10200, experience: 7, performance: 4.6, isActive: true },
  { id: 8, name: "Mona", department: "HR", salary: 8000, experience: 5, performance: 4.5, isActive: true },
];


//  استخدم filter لإظهار الموظفين النشيطين فقط 
//  خلال نفس الفلترة، استخرج فقط الموظفين اللي أداؤهم (performance >= 4.5).

const employeeisActive = employees.filter((employee) => employee.isActive && employee.performance >= 4.5)

// احسب متوسط الرواتب لهؤلاء الموظفين باستخدام reduce.

const avgSalary = employeeisActive.reduce((acc, emp) => acc + emp.salary, 0) / employeeisActive.length;
// console.log(avgSalary);

// استخدم map لعرض أسماء الموظفين + القسم + مرتبهم الجديد بعد زيادة 10%.

const raiseActiveEmployees = employeeisActive.map(emp => {
  return {
    name: emp.name,
    department: emp.department,
    newSalary: (emp.salary * 1.1).toFixed(2)
  };
});

console.log(raiseActiveEmployees);

// استخدم find لإيجاد الموظف الأعلى أداءً في الشركة.
// اطبع النتائج في الـ console 

const topEmployee = employees.find(
  emp => emp.performance === Math.max(...employees.map(e => e.performance))
);



// raiseActiveEmployees.forEach(emp =>
//   console.log(`name: ${emp.name} | department: ${emp.department} | new salary: ${emp.newSalary} EGP`)
// );
