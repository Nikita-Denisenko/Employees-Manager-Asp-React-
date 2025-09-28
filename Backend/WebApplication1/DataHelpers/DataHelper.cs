using EmployeesManager.Models;
using System.Text.Json;

namespace EmployeesManager.DataLoaders
{
    public static class DataHelper
    {
        private static readonly JsonSerializerOptions _options = new()
        {
            WriteIndented = true,
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
        };

        public static EmployeesManagement? LoadEmployeesManagement(string filePath)
        {
            if (!File.Exists(filePath))
                return null;

            try
            {
                var fileText = File.ReadAllText(filePath);
                return JsonSerializer.Deserialize<EmployeesManagement>(fileText, _options);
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

        public static void SaveEmployeesManagement(EmployeesManagement management, string filePath)
        {
            var fileText = JsonSerializer.Serialize(management, _options);
            File.WriteAllText(filePath, fileText);
        }
    }
}
