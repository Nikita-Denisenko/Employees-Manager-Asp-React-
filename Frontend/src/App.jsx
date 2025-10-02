import { useState, useEffect } from 'react'
import Menu from './components/Menu/Menu'
import EmployeeList from './components/EmployeeList/EmployeeList'
import AddEmployeeForm from './components/AddEmployeeForm/AddEmployeeForm'
import { employeeService } from './services/employeeService'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ criteria: 'Name', descending: false })
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)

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
      await loadEmployees() // Перезагружаем с бэкенда
      setShowAddForm(false)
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

  if (loading) return <div className="loading">Загрузка сотрудников...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="app">
      <Menu 
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        onAddClick={handleAddClick}
        onSortChange={handleSortChange}
      />
      <EmployeeList 
        employees={employees}
        searchTerm={searchTerm}
        onDeleteEmployee={handleDeleteEmployee}
      />
      
      {showAddForm && (
        <AddEmployeeForm 
          onClose={() => setShowAddForm(false)}
          onEmployeeAdded={handleEmployeeAdded}
        />
      )}
    </div>
  )
}

export default App