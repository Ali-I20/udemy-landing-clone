import './courses.css';
import img1 from './../../assets/1.png'
import img2 from './../../assets/2.png'
import img3 from './../../assets/3.png'
import img4 from './../../assets/4.png'
import { Card } from "react-bootstrap";

function Courses() {
    return (
        <div id="courses">
            <div id="header">
                <h3>Skills to transform your career and life</h3>
                <p>From critical skills to technical topics, Udemy supports your professional development.</p>
            </div>
            <div id="categories">
                <p id="aicat">Artificial Intelligence</p>
                <p>Python</p>
                <p>Microsoft Excel</p>
                <p>AI Agents</p>
                <p>Digital Marketing</p>
                <p>Amazon AWS</p>
            </div>
            <div id="cards">
                <Card className="carddd">
                    <img src={img1} />
                    <h5>The AI Engineer Course 2025: Complete AI Engineer Bootcamp</h5>
                </Card>
                <Card className="carddd">
                    <img src={img2} />
                    <h5>Intro to AI Agents and Agentic AI</h5>
                </Card>
                <Card className="carddd">
                    <img src={img3} />
                    <h5>Artificial Intelligence for Business + ChatGPT Prize [2025]</h5>
                </Card>
                <Card className="carddd">
                    <img src={img4} />
                    <h5>Data Science & AI Masters 2025 - From Python To Gen AI</h5>
                </Card>
            </div>
        </div>
    );
}

export default Courses;