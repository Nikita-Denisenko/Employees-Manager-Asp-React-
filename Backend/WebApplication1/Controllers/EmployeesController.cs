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
        private readonly EmployeesManagement _employessManagement;

        public EmployeesController(EmployeesManagement management)
        {
            _employessManagement = management;
        }

        [HttpGet]
        public IActionResult GetEmployees
        (
            [FromQuery] OrderParamType orderParam = OrderParamType.Name,
            [FromQuery] bool byDescending = false
        )
        {
            var employees = _employessManagement.OrderedByParam(orderParam, byDescending);
            return Ok(employees);
        }

        [HttpGet("{id:int}")]
        public IActionResult GetEmployeeById(int id)
        {
            var employee = _employessManagement.GetEmployeeById(id);
            return employee != null ? Ok(employee) : NotFound();
        }

        [HttpPost]
        public IActionResult AddEmployee([FromBody] Employee employee)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (_employessManagement.Employees.Any(e => e.Id == employee.Id))
                return Conflict("Сотрудник с таким ID уже существует");

            _employessManagement.AddEmployee(employee);
            SaveEmployees(_employessManagement.Employees, "Data/employees.json");
            return Ok("Сотрудник успешно добавлен!");
        }

        [HttpDelete]
        public IActionResult ClearEmployees()
        {
            _employessManagement.ClearEmployees();
            SaveEmployees(_employessManagement.Employees, "Data/employees.json");
            return Ok("Список сотрудников очищен!");
        }

        [HttpDelete("{id:int}")]
        public IActionResult DeleteEmployeeById(int id)
        {
            var deletedUser = _employessManagement.DeleteEmployeeById(id);
            SaveEmployees(_employessManagement.Employees, "Data/employees.json");
            return deletedUser != null ? Ok($"Сотрудник {deletedUser.Name} успешно был удалён.") : NotFound("Не удалось удалить сотрудника");
        }
    }
}
