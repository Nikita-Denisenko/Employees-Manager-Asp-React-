const API_URL = 'http://localhost:5205/api/employees'

export const employeeService = {
  async getEmployees(sortConfig = null) {
    try {
      let url = API_URL
      
      if (sortConfig) {
        const params = new URLSearchParams({
          orderParam: sortConfig.criteria,
          byDescending: sortConfig.descending.toString()
        })
        url += `?${params}`
      }

      const response = await fetch(url)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('Ошибка загрузки сотрудников:', error)
      throw error
    }
  },

  async addEmployee(employee) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(employee)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('Ошибка добавления сотрудника:', error)
      throw error
    }
  },

  async updateEmployee(id, employee) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(employee)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('Ошибка обновления сотрудника:', error)
      throw error
    }
  },

  async deleteEmployee(id) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
    
    try {
      return await response.json()
    } catch {
      return await response.text()
    }
  },

  async clearEmployees() {
    const response = await fetch(API_URL, {
      method: 'DELETE'
    })
    
    try {
      return await response.json()
    } catch {
      return await response.text()
    }
  }
}