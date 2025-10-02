import { useEffect, useState } from "react"


function App() {



  const [query, setQuery] = useState("")

  const [suggestions, setSuggestions] = useState([])

  const [showDropDown, setShowDropDown] = useState(false)




  useEffect(() => {
    if (query.trim() === "") {
      setSuggestions([])
      setShowDropDown(false)
      return
    }
    const timer = setTimeout(() => {
      fetch(`http://localhost:3333/products?search=${query}`)

        .then(res => res.json())

        .then(data => {
          setSuggestions(data)
          setShowDropDown(true)
        }
        )
        .catch(err => console.error(err))
    }, 500);

return () => clearTimeout(timer)

  }, [query])

  const handleChange = (e) => {
    setQuery(e.target.value)
  }

  const handleSelect = (item) => {
    setQuery(item.name)
    setShowDropDown(false)
  }
  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Cerca.."
          value={query}
          onChange={handleChange}
        />
        {showDropDown && suggestions.length > 0 && (
          <ul>
            {suggestions.map(item => (
              <li key={item.id} onClick={() => handleSelect(item)}>{item.name}</li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default App
