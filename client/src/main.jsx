import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import useUserStore from './store/userStore'
import { auth } from './lib/firebase'
import { onAuthStateChanged } from 'firebase/auth'

const Root = () => {
  const setUser = useUserStore((state) => state.setUser)
  const fetchProfile = useUserStore((state) => state.fetchProfile)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user)
        fetchProfile(user.uid)
      } else {
        setUser(null)
      }
    })
    return () => unsubscribe()
  }, [setUser, fetchProfile])

  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
