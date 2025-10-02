using EmployeesManager.DataLoaders;
using EmployeesManager.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<EmployeesManagement>(provider =>
{
    var employees = DataHelper.LoadEmployees("Data/employees.json");
    return employees != null 
    ? new EmployeesManagement(employees) 
    : new EmployeesManagement(new List<Employee>());
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:5173") 
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddControllers();

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseCors("AllowReactApp");

app.UseAuthorization();

app.MapControllers();

app.Run();
