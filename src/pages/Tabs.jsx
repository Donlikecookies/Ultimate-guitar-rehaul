import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SearchBar from '../components/SearchBar'
import TabCard from '../components/TabCard'
import { tabs } from '../data/tabs'
import { tabTypeOptions, difficultyOptions } from '../data/tabFilters'

function Tabs() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [selectedType, setSelectedType] = useState('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState('All')

  const filteredTabs = tabs.filter((tab) => {
    const searchableText = `${tab.songTitle} ${tab.artistName}`.toLowerCase()
    const matchesQuery = searchableText.includes(query.trim().toLowerCase())
    const matchesType = selectedType === 'All' || tab.tabType === selectedType
    const matchesDifficulty = selectedDifficulty === 'All' || tab.difficulty === selectedDifficulty
    return matchesQuery && matchesType && matchesDifficulty
  })

  return (
    <>
      <PageHeader title="Tabs and chords" subtitle="Search the library and filter by type or difficulty." />

      <div className="container">
        <div className="row g-3 mb-4">
          <div className="col-12 col-lg-6">
            <SearchBar value={query} onChange={setQuery} />
          </div>
          <div className="col-6 col-lg-3">
            <label htmlFor="tabType" className="form-label">
              Type
            </label>
            <select
              id="tabType"
              className="form-select"
              value={selectedType}
              onChange={(event) => setSelectedType(event.target.value)}
            >
              {tabTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6 col-lg-3">
            <label htmlFor="difficulty" className="form-label">
              Difficulty
            </label>
            <select
              id="difficulty"
              className="form-select"
              value={selectedDifficulty}
              onChange={(event) => setSelectedDifficulty(event.target.value)}
            >
              {difficultyOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-secondary">{filteredTabs.length} results</p>

        {filteredTabs.length === 0 ? (
          <p className="py-5 text-center">No tabs match your search. Try different filters.</p>
        ) : (
          <div className="row g-4">
            {filteredTabs.map((tab) => (
              <div className="col-12 col-sm-6 col-lg-4" key={tab.id}>
                <TabCard tab={tab} />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Tabs