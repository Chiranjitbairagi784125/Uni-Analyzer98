import { create } from 'zustand'
import { Bookmark } from '../types'

interface BookmarkStore {
  bookmarks: Bookmark[]
  addBookmark: (universityId: string) => void
  removeBookmark: (universityId: string) => void
  isBookmarked: (universityId: string) => boolean
  getBookmarks: () => Bookmark[]
}

const loadBookmarks = (): Bookmark[] => {
  try {
    const stored = localStorage.getItem('bookmarks')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const saveBookmarks = (bookmarks: Bookmark[]) => {
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks))
}

export const useBookmarkStore = create<BookmarkStore>((set, get) => ({
  bookmarks: loadBookmarks(),
  addBookmark: (universityId: string) => {
    set((state) => {
      const newBookmarks = [
        ...state.bookmarks,
        { universityId, bookmarkedAt: new Date().toISOString() }
      ]
      saveBookmarks(newBookmarks)
      return { bookmarks: newBookmarks }
    })
  },
  removeBookmark: (universityId: string) => {
    set((state) => {
      const newBookmarks = state.bookmarks.filter(b => b.universityId !== universityId)
      saveBookmarks(newBookmarks)
      return { bookmarks: newBookmarks }
    })
  },
  isBookmarked: (universityId: string) => {
    return get().bookmarks.some(b => b.universityId === universityId)
  },
  getBookmarks: () => get().bookmarks
}))
