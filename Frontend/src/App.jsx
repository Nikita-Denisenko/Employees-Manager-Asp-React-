import { useState, useEffect } from 'react'
import Menu from './components/Menu/Menu'
import EmployeeList from './components/EmployeeList/EmployeeList'
import AddEmployeeForm from './components/AddEmployeeForm/AddEmployeeForm'
import EditEmployeeForm from './components/EditEmployeeForm/EditEmployeeForm'
import { employeeService } from './services/employeeService'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ criteria: 'Name', descending: false })
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)

  useEffect(() => {
    loadEmployees()
  }, [sortConfig])

  const loadEmployees = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await employeeService.getEmployees(sortConfig)
      setEmployees(data)
    } catch (err) {
      setError('Не удалось загрузить сотрудников: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleAddClick = () => {
    setShowAddForm(true)
  }

  const handleEmployeeAdded = async (newEmployee) => {
    try {
      console.log('📤 Добавляем сотрудника на бэкенд:', newEmployee)
      await employeeService.addEmployee(newEmployee)
      await loadEmployees()
      setShowAddForm(false)
      alert('Сотрудник успешно добавлен!')
    } catch (err) {
      console.error('❌ Ошибка добавления:', err)
      setError('Не удалось добавить сотрудника: ' + err.message)
    }
  }

  const handleSortChange = (newSortConfig) => {
    setSortConfig(newSortConfig)
  }

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Удалить сотрудника?')) {
      try {
        await employeeService.deleteEmployee(id)
        await loadEmployees()
      } catch (err) {
        setError('Не удалось удалить сотрудника: ' + err.message)
      }
    }
  }

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee)
  }

  const handleEmployeeUpdated = async (updatedEmployee) => {
    try {
      console.log('✏️ Сохраняем изменения:', updatedEmployee)
      await employeeService.updateEmployee(updatedEmployee.Id, updatedEmployee)
      await loadEmployees()
      setEditingEmployee(null)
      alert('Сотрудник успешно обновлён!')
    } catch (err) {
      setError('Не удалось обновить сотрудника: ' + err.message)
    }
  }

  const handleClearAll = async () => {
    if (window.confirm('Точно удалить ВСЕХ сотрудников? Это действие нельзя отменить!')) {
      try {
        await employeeService.clearEmployees()
        await loadEmployees()
        alert('Все сотрудники удалены!')
      } catch (err) {
        setError('Не удалось очистить список сотрудников')
      }
    }
  }

  if (loading) return <div className="loading">Загрузка сотрудников...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="app">
      <Menu 
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        onAddClick={handleAddClick}
        onSortChange={handleSortChange}
        onClearAllClick={handleClearAll}
      />
      <EmployeeList 
        employees={employees}
        searchTerm={searchTerm}
        onDeleteEmployee={handleDeleteEmployee}
        onEditEmployee={handleEditEmployee}
      />
      
      {showAddForm && (
        <AddEmployeeForm 
          onClose={() => setShowAddForm(false)}
          onEmployeeAdded={handleEmployeeAdded}
        />
      )}
      
      {editingEmployee && (
        <EditEmployeeForm 
          employee={editingEmployee}
          onClose={() => setEditingEmployee(null)}
          onEmployeeUpdated={handleEmployeeUpdated}
        />
      )}
    </div>
  )
}

export default App