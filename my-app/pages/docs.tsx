"use client"

import { useState, useEffect, useRef } from "react"
import { Doc } from "./api/docs"

// fix SSR

interface DocumentItemProps {
  document: Doc
}

interface SearchInputProps {
  searchTerm: string
  onInput: (searchTerm: string) => void
}

const debounce = () => {}

// This would need to be responsive!
const DocumentItem = ({ document }: DocumentItemProps) => {
  return (
    <li>
      <h2>
        {document.language} - {document.title}
      </h2>
      <p>{document.body}</p>
    </li>
  )
}

const SearchInput = ({ searchTerm, onInput }: SearchInputProps) => {
  return (
    <input
      type="text"
      placeholder="Search documents"
      value={searchTerm}
      onChange={(e) => onInput(e.target.value)}
    />
  )
}

const DEBOUCE_INTERVAL = 300

export default function DocsPage() {
  const [docs, setDocs] = useState<Doc[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const fetchDocs = async () => {
    try {
      const response = await fetch("/api/docs")
      setDocs(await response.json())
    } catch (error) {
      setError(error as string)
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchDocs()
  }, [])

  // handle filtered search later
  // filteredDocs = useMemo(() => {
  //   return docs.filter((document) => {
  //     return document.title.toLowerCase().includes(searchTerm.toLowerCase()) || document.body.toLowerCase().includes(searchTerm.toLowerCase())
  //   })
  // }, [docs, searchTerm])

  const handleSearch = () => {
    // already debounced method
    // Debounced search handler using useRef and setTimeout (client-side debounce pattern)

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }
    debounceRef.current = setTimeout(() => {
      fetchDocs()
    }, DEBOUCE_INTERVAL)
  }

  return (
    <main>
      <h1>Docs Page</h1>

      <SearchInput searchTerm={searchTerm} onSearch={handleSearch} />

      <ul>
        {error && <pre>{error}</pre>}

        {isLoading && <div>Loading...</div>}

        {docs.length > 0 && (
          <ul>
            {docs.map((document, index) => {
              return <DocumentItem key={index} document={document} />
            })}
          </ul>
        )}
      </ul>
    </main>
  )
}
