import { useEffect } from 'react'

// Sets the browser tab title and meta description for each page.
export default function useDocumentMeta(title, description) {
  useEffect(() => {
    document.title = `${title} | BoardPrep`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
