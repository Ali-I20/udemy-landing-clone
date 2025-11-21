import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navvbar from './components/navbar/navbar.js';
import Offer from './components/offer/offer.js'
import Skills from './components/skills/skills.js'
import Ai from './components/ai/ai.js'
import Companies from './components/companies/companies.js'
import Courses from './components/courses/courses.js'

function App() {
  return (
    <div>
        <Navvbar />
        <Offer />
        <Skills />
        <Ai />
        <Courses />
        <Companies />
    </div>
  );
}

export default App;
