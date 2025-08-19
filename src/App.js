import './App.css';
import Dashboard from './Dashboard/Dashboard';
import Login from './Login/Login';
import Header from './Header/Header';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Header/>} />
        <Route path='/Login' element={<Login/>} />
        <Route path='/Dashboard' element={<Dashboard/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
