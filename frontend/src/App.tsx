
import {BrowserRouter,Routes,Route} from 'react-router-dom'

import './Reset.css'
import './App.css';
import Home from './Pages/Home'
import NotFound from './Pages/NotFound';
import SuccessPage from './Pages/SuccessPage';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </BrowserRouter>
    
  );
}

export default App;
