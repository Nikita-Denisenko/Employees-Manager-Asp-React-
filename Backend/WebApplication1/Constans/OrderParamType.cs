using System.ComponentModel.DataAnnotations;

namespace EmployeesManager.Constans
{
    public enum OrderParamType
    {
        [Display(Name = "date")]
        DateTime,

        [Display(Name = "name")]
        Name,

        [Display(Name = "salary")]
        Salary
    }
}
