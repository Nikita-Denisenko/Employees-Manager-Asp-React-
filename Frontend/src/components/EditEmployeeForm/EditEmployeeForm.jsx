import { useState, useEffect } from 'react'
import './EditEmployeeForm.css'

function EditEmployeeForm({ employee, onClose, onEmployeeUpdated }) {
  const [formData, setFormData] = useState({
    name: '',
    post: '',
    salary: '',
    hiringDateTime: ''
  })

  // Заполняем форму данными сотрудника при открытии
  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        post: employee.post || '',
        salary: employee.salary || '',
        hiringDateTime: employee.hiringDateTime 
          ? new Date(employee.hiringDateTime).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0]
      })
    }
  }, [employee])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const updatedEmployee = {
      Id: employee.id, // 👈 сохраняем оригинальный ID
      Name: formData.name,
      Post: formData.post,
      Salary: Number(formData.salary),
      HiringDateTime: new Date(formData.hiringDateTime).toISOString()
    }

    console.log('✏️ Обновляем сотрудника:', updatedEmployee)
    await onEmployeeUpdated(updatedEmployee)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!employee) return null

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>✏️ Редактировать сотрудника</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Имя:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Должность:</label>
            <input
              type="text"
              name="post"
              value={formData.post}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Зарплата:</label>
            <input
              type="number"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Дата приема:</label>
            <input
              type="date"
              name="hiringDateTime"
              value={formData.hiringDateTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn btn-primary">
              Сохранить
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditEmployeeForm