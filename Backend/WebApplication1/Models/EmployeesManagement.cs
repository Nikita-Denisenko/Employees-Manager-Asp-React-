using EmployeesManager.Constans;
using System.Data;

namespace EmployeesManager.Models
{
    public class EmployeesManagement(List<Employee> employees)
    {
        public List<Employee> Employees { get; private set; } = employees;

        public void AddEmployee(Employee employee) => Employees.Add(employee);

        public void ClearEmployees() => Employees.Clear(); 

        public void UpdateEmployee(int id, Employee updatedEmployee)
        {
            var employee = GetEmployeeById(id);
            if (employee != null)
            {
                employee.Id = updatedEmployee.Id;
                employee.Name = updatedEmployee.Name;
                employee.Post = updatedEmployee.Post;
                employee.Salary = updatedEmployee.Salary;
                employee.HiringDateTime = updatedEmployee.HiringDateTime;
            }
        }

        public Employee? GetEmployeeById(int id)
        {
            var employee = Employees.FirstOrDefault(employee => employee.Id == id);
            var message = employee is null ? "Ошибка, не удалось найти сотрудника!" : "Сотрудник успешно найден!";
            Console.WriteLine(message);
            return employee;
        }

        public List<Employee> OrderedByParam(OrderParamType param, bool byDescending = false)
        {
            var orderedEmpoyees = param switch
            {
                OrderParamType.DateTime =>
                    byDescending
                   ? Employees.OrderByDescending(employee => employee.HiringDateTime).ToList()
                   : Employees.OrderBy(employee => employee.HiringDateTime).ToList(),

                OrderParamType.Name =>
                    byDescending
                    ? Employees.OrderByDescending(employee => employee.Name).ToList()
                    : Employees.OrderBy(employee => employee.Name).ToList(),

                OrderParamType.Salary =>
                    byDescending
                    ? Employees.OrderByDescending(employee => employee.Salary).ToList()
                    : Employees.OrderBy(employee => employee.Salary).ToList(),

                _ => throw new Exception("Ошибка, тип не найден!")
            };

            return orderedEmpoyees;
        }

        public Employee? DeleteEmployeeById(int id)
        {
            var employee = GetEmployeeById(id);
            if (employee is null) return null;
            Employees.Remove(employee);
            return employee;
        }
    }
}
