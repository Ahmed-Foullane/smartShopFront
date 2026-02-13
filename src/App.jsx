import './App.css'
import { AuthProvider } from './contexts/AuthContext'
import Login from './pages/auth/login'

function App() {
  return (
    <AuthProvider>
      <Login/>
    </AuthProvider>
  )
}

export default App
