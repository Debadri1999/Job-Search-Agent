import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Hero from './components/Hero.jsx';
import Dashboard from './components/Dashboard.jsx';
import ResumeUpload from './components/ResumeUpload.jsx';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<ResumeUpload />} />
      </Routes>
    </Layout>
  );
}

export default App;

