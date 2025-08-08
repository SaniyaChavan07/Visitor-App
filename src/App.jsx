import { Routes, Route, Link, BrowserRouter } from 'react-router-dom';
import VisitorPage from './pages/VisitorPage.jsx';
import EventPage from './pages/EventPage.jsx';
import Container from './pages/Container.jsx';

function App() {
  return (
    <BrowserRouter>
    <Container >
    <div className="app">
      <nav className="navbar">
        <Link to="/">Visitor Page</Link>
        <Link to="/event">Event Page</Link>
      </nav>
      <Routes>
        <Route path="/" element={<VisitorPage />} />
        <Route path="/event" element={<EventPage />} />
      </Routes>
    </div>
    </Container>
    </BrowserRouter>
  );
}

export default App;
