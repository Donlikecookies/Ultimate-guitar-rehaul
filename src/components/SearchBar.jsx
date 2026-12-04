function SearchBar({ value, onChange, onSubmit, placeholder = 'Search songs or artists' }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    if (onSubmit) onSubmit()
  }

  return (
    <form className="input-group input-group-lg" onSubmit={handleSubmit} role="search">
      <input
        type="search"
        className="form-control"
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button className="btn btn-primary" type="submit">
        Search
      </button>
    </form>
  )
}

export default SearchBar