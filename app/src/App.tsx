import LoginCipher from './components/LoginCipher'
import './App.css'

function App() {
  return (
    <div className="App">
      <header style={{ backgroundColor: '#282c34', padding: '20px', color: 'white', textAlign: 'center' }}>
        <h1>Crypto Login App</h1>
      </header>
      <main>
        <LoginCipher />
      </main>
    </div>
  )
}

export default App
