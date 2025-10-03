import './EmployeeList.css'

function EmployeeList({ employees = [], searchTerm, onDeleteEmployee, onEditEmployee }) {
  
  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (filteredEmployees.length === 0) {
    return (
      <div className="employee-list">
        <div className="empty-state">
          <h3>📭 Сотрудников не найдено</h3>
          <p>Попробуйте изменить поисковый запрос или добавить новых сотрудников</p>
        </div>
      </div>
    )
  }

  return (
    <div className="employee-list">
      {filteredEmployees.map(employee => (
        <div key={employee.id} className="employee-card">
          <div className="employee-avatar">
            {employee.name.charAt(0).toUpperCase()}
          </div>
          <div className="employee-info">
            <h3 className="employee-name">{employee.name}</h3>
            <p className="employee-position">{employee.post}</p>
            <p className="employee-salary">💰 ${employee.salary}</p>
            {employee.hiringDateTime && (
              <p className="employee-date">
                📅 {new Date(employee.hiringDateTime).toLocaleDateString()}
              </p>
            )}
          </div>
          <div className="employee-actions">
            <button 
              className="btn-edit"
              onClick={() => onEditEmployee(employee)}
            >
              ✏️
            </button>
            <button 
              className="btn-delete"
              onClick={() => onDeleteEmployee(employee.id)}
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default EmployeeList