import { useState } from 'react'
import './AddEmployeeForm.css'

function AddEmployeeForm({ onClose, onEmployeeAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    post: '',           
    salary: '',
    hiringDateTime: new Date().toISOString().split('T')[0]
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const employee = {
    Id: Math.floor(Date.now() / 1000), 
    Name: formData.name,
    Post: formData.post,
    Salary: Number(formData.salary),
    HiringDateTime: new Date(formData.hiringDateTime).toISOString() 
  }

    console.log('🔄 Отправка формы:', employee)
    await onEmployeeAdded(employee)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>➕ Добавить сотрудника</h2>
        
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
              name="post"           // 👈 меняем name на post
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
              name="hiringDateTime"  // 👈 добавляем поле даты
              value={formData.hiringDateTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn btn-primary">
              Добавить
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

export default AddEmployeeForm