import { useState, useEffect, useRef } from 'react'
import './Menu.css'

function Menu({ 
  searchTerm, 
  onSearchChange, 
  onAddClick,
  onSortChange
}) {
  const [showSort, setShowSort] = useState(false)
  const [sortConfig, setSortConfig] = useState({
    criteria: 'Name',
    descending: false
  })
  
  const sortRef = useRef(null)

  // Закрытие модалки при клике мимо
  useEffect(() => {
    function handleClickOutside(event) {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setShowSort(false)
      }
    }

    if (showSort) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showSort])

  const handleSortApply = () => {
    onSortChange(sortConfig)
    setShowSort(false)
  }

  return (
    <div className="menu">
      <div className="menu-title">
        <h1>👥 Employees Manager</h1>
      </div>

      <div className="menu-actions">
        <button className="btn btn-primary" onClick={onAddClick}>
          ➕ Добавить
        </button>
        
        <div className="sort-container" ref={sortRef}>
          <button 
            className="btn btn-secondary" 
            onClick={() => setShowSort(!showSort)}
          >
            🔄 Сортировать
          </button>
          
          {showSort && (
            <div className="sort-dropdown">
              <h4>Сортировка:</h4>
              
              <label className="sort-option">
                <input 
                  type="radio" 
                  name="sortCriteria"
                  checked={sortConfig.criteria === 'Name'}
                  onChange={() => setSortConfig({...sortConfig, criteria: 'Name'})}
                /> 
                <span>По имени</span>
              </label>
              
              <label className="sort-option">
                <input 
                  type="radio" 
                  name="sortCriteria"
                  checked={sortConfig.criteria === 'Salary'}
                  onChange={() => setSortConfig({...sortConfig, criteria: 'Salary'})}
                /> 
                <span>По зарплате</span>
              </label>

              <label className="sort-option">
                <input 
                  type="radio" 
                  name="sortCriteria"
                  checked={sortConfig.criteria === 'DateTime'}
                  onChange={() => setSortConfig({...sortConfig, criteria: 'DateTime'})}
                /> 
                <span>По дате приема</span>
              </label>

              <div className="sort-direction">
                <label className="direction-option">
                  <input 
                    type="checkbox" 
                    checked={sortConfig.descending}
                    onChange={(e) => setSortConfig({...sortConfig, descending: e.target.checked})}
                  /> 
                  <span>По убыванию</span>
                </label>
              </div>

              <div className="sort-buttons">
                <button className="btn btn-primary btn-small" onClick={handleSortApply}>
                  Применить
                </button>
                <button className="btn btn-secondary btn-small" onClick={() => setShowSort(false)}>
                  Отмена
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="search-container">
        <input 
          type="text"
          placeholder="Поиск по имени..."
          value={searchTerm}
          onChange={onSearchChange}
          className="search-input"
        />
      </div>
    </div>
  )
}

export default Menu