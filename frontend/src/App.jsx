import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CityDetails from './pages/CityDetails.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Cities from './pages/Cities.jsx';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/cities/:cityId" element={<CityDetails />} />
                <Route path="/projects/:projectId" element={<ProjectDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/cities" element={<Cities />} />
                <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;