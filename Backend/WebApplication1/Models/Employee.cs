using Microsoft.Extensions.Hosting;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using System.Xml.Linq;

namespace EmployeesManager.Models
{
    public class Employee
    {
        public Employee() { }

        public Employee(int id, string name, string post, decimal salary, DateTime hiringDateTime)
        {
            Id = id;
            Name = name;
            Post = post;
            Salary = salary;
            HiringDateTime = hiringDateTime;
        }

        public int Id { get; set; }

        [Required(ErrorMessage = "Имя обязательно")]
        [StringLength(50, ErrorMessage = "Имя не длиннее 50 символов")]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Должность обязательна")]
        public string Post { get; set; } = string.Empty;

        [Range(1, 1000000, ErrorMessage = "Зарплата от 1 до 1.000.000")]
        public decimal Salary { get; set; }
        public DateTime HiringDateTime { get; set; }
    }
}
