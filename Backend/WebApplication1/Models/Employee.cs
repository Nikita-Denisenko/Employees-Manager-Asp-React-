namespace EmployeesManager.Models
{
    public class Employee
    (
        int id,
        string name,
        string post,
        decimal salary,
        DateTime hiringDateTime
    )
    {
        public int Id { get; } = id;
        public string Name { get; } = name;
        public string Post { get; } = post;
        public decimal Salary { get; private set; } = salary;
        public DateTime HiringDateTime { get; } = hiringDateTime;
    }
}
