import logo from './logo.svg';
import './App.css';
import MaterialsCategories from './components/MaterialsCategories';
import Products from './Products';
import BackendError from './ErrorTreating/BackendError';
import FrontendError from './ErrorTreating/FrontendError';


import { Route, Routes } from "react-router-dom";


function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/products" element={<Products />} />
        <Route path="/materials" element={<MaterialsCategories />} />
        
        <Route path="/backendError" element={<BackendError />} />
        <Route path="/:id" element={<FrontendError />} />
        <Route path="/products/:id" element={<FrontendError />} />
        <Route path="/" element={<FrontendError />} />
      </Routes>

      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
      
    </div>
  );
}

export default App;
