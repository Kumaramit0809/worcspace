import { useState, useCallback, useEffect } from 'react'
import { STORAGE_KEY, SEED_DATA } from '../data/mockData'

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA))
      return SEED_DATA
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : SEED_DATA
  } catch {
    return SEED_DATA
  }
}

function writeStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (err) {
    console.warn('[useKnowledgeBase] localStorage write failed:', err)
  }
}

function uid() {
  return `kb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function todayFormatted() {
  const d = new Date()
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${dd}/${mm}/${yyyy}`
}

export function useKnowledgeBase() {
  const [items, setItems] = useState(() => readStorage())

  useEffect(() => {
    writeStorage(items)
  }, [items])

  const addItem = useCallback((data) => {
    const newItem = {
      id: uid(),
      title: data.title.trim(),
      description: data.description?.trim() || '',
      vectorStore: data.vectorStore,
      embeddingModel: data.embeddingModel,
      createdOn: todayFormatted(),
    }
    setItems((prev) => [newItem, ...prev])
    return newItem
  }, [])

  const deleteItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const clearAll = useCallback(() => {
    setItems([])
  }, [])

  return { items, addItem, deleteItem, clearAll }
}