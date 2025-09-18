import logo from './logo.svg';
import './App.css';
 import Welcome from './Components/Welcome';
 import Profile from './Components/Profile';
function App() {
  return (
    <div className="App">
      <header className="App-header">
      <h1>Welcome to React</h1>
      <Welcome></Welcome>
      <Profile></Profile>
      </header>
    </div>
  );
}

export default App;
