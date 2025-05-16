import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Feed from './Feed';
import Profile from './Profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/feed" element={<Feed />} />
        <Route path="/profile" element={<Profile />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;
