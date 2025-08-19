import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import Park2Page from './pages/Park2Page';
import Park3Page from './pages/Park3Page';
import Park1Page from './pages/Park1Page';
import ScrollToTop from './components/ScrollToTop';
import ProfilePage from './pages/ProfilePage';
import ParkingsPage from './pages/ParkingsPage';
import OwnersPage from './pages/OwnersPage';
import ContactsPage from './pages/ContactsPage';
import StatementPage from './pages/StatementPage';

function App() {
  return (
    <Router >
      <div>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<RegisterPage/>} />
          <Route path="/login" element={<LoginPage/>} />
          <Route path="/home" element={<HomePage/>} />
          <Route path="/park1" element={<Park1Page/>} />
          <Route path="/park2" element={<Park2Page/>} />
          <Route path="/park3" element={<Park3Page/>} />
          <Route path="/profile" element={<ProfilePage/>} />
          <Route path="/parkings" element={<ParkingsPage/>} />
          <Route path="/owners" element={<OwnersPage/>} />
          <Route path="/contacts" element={<ContactsPage/>} />
          <Route path="/statement" element={<StatementPage/>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
