using EmployeesManager.Constans;
using EmployeesManager.Models;
using Microsoft.AspNetCore.Mvc;
using static EmployeesManager.DataLoaders.DataHelper;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeesController : ControllerBase
    {
        private readonly EmployeesManagement _employeesManagement;

        public EmployeesController(EmployeesManagement management)
        {
            _employeesManagement = management;
        }

        [HttpGet]
        public IActionResult GetEmployees([FromQuery] OrderParamType orderParam = OrderParamType.Name, [FromQuery] bool byDescending = false)
        {
            var employees = _employeesManagement.OrderedByParam(orderParam, byDescending);
            return Ok(employees);
        }

        [HttpGet("{id:int}")]
        public IActionResult GetEmployeeById(int id)
        {
            var employee = _employeesManagement.GetEmployeeById(id);

            if (employee == null)
                return NotFound(new { error = "Сотрудник не найден" });

            return Ok(employee);
        }

        [HttpPost]
        public IActionResult AddEmployee([FromBody] Employee employee)
        {
            Console.WriteLine($" POST /api/employees ВЫЗВАН!");
            Console.WriteLine($" Полученные данные: {System.Text.Json.JsonSerializer.Serialize(employee)}");

            if (!ModelState.IsValid)
            {
                Console.WriteLine($" ModelState ошибки:");
                foreach (var error in ModelState.Values.SelectMany(v => v.Errors))
                {
                    Console.WriteLine($"   - {error.ErrorMessage}");
                }
                return BadRequest(new { error = "Невалидные данные сотрудника", details = ModelState });
            }

            Console.WriteLine($" Данные валидны! Добавляем сотрудника...");

            _employeesManagement.AddEmployee(employee);
            SaveEmployees(_employeesManagement.Employees, "Data/employees.json");

            return Ok(new
            {
                message = "Сотрудник успешно добавлен!",
                employee = employee
            });
        }

        [HttpPut("{id:int}")]
        public IActionResult UpdateEmployee(int id, [FromBody] Employee updatedEmployee)
        {
            if (id != updatedEmployee.Id)
                return BadRequest("ID в пути и теле не совпадают");

            _employeesManagement.UpdateEmployee(id, updatedEmployee);
            SaveEmployees(_employeesManagement.Employees, "Data/employees.json");

            return Ok(new { message = "Сотрудник обновлен" });
        }

        [HttpDelete("{id:int}")]
        public IActionResult DeleteEmployeeById(int id)
        {
            var deletedEmployee = _employeesManagement.DeleteEmployeeById(id);
            SaveEmployees(_employeesManagement.Employees, "Data/employees.json");

            return Ok(new
            {
                message = "Сотрудник успешно удалён!",
                deletedEmployee = deletedEmployee
            });
        }

        [HttpDelete]
        public IActionResult ClearEmployees()
        {
            _employeesManagement.ClearEmployees();
            SaveEmployees(_employeesManagement.Employees, "Data/employees.json");

            return Ok(new { message = "Все сотрудники удалены!" });
        }
    }
}