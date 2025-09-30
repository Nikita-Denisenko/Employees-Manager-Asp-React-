using EmployeesManager.Models;
using System.Text.Json;

namespace EmployeesManager.DataLoaders
{
    public static class DataHelper
    {
        private static readonly JsonSerializerOptions _options = new()
        {
            WriteIndented = true,
            Encoder = System.Text.Encodings.Web.JavaScriptEncoder.UnsafeRelaxedJsonEscaping
        };

        public static List<Employee>? LoadEmployees(string filePath)
        {
            if (!File.Exists(filePath))
                return null;

            try
            {
                var fileText = File.ReadAllText(filePath);
                return JsonSerializer.Deserialize<List<Employee>>(fileText, _options);
            }
            catch (JsonException ex)
            {
                throw new Exception($"Ошибка формата файла: {ex.Message}");
            }
            catch (Exception ex)
            {
                throw new Exception($"Ошибка загрузки: {ex.Message}");
            }
        }

        public static void SaveEmployees(List<Employee> employees, string filePath)
        {
            var fileText = JsonSerializer.Serialize(employees, _options);
            File.WriteAllText(filePath, fileText);
        }
    }
}
