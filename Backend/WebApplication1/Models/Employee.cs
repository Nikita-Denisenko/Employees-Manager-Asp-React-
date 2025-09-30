using Microsoft.Extensions.Hosting;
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
        public string Name { get; set; } = string.Empty;
        public string Post { get; set; } = string.Empty;
        public decimal Salary { get; set; }
        public DateTime HiringDateTime { get; set; }
    }
}
