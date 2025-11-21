import "./skills.css"
import genai from "./../../assets/generative-ai.webp"
import cert from "./../../assets/certifications.webp"
import data from "./../../assets/data-science.webp"
import { Card } from "react-bootstrap";

function Skills() {
    return (
        <div className="skillsPage">
            <div id="stext">
                <h3>Learn essential career and life skills</h3>
                <p>Udemy helps you build in-demand skills fast and advance your career in a changing job market.</p>
            </div>
            <div id="simages">
                <div className="skillImage" id="gen">
                    <img className="im" src={genai} />
                    <Card className="ncard">
                        <Card.Title>Generative AI</Card.Title>
                    </Card>
                </div>
                <div className="skillImage">
                    <img className="im" src={cert} />
                    <Card className="ncard">
                        <Card.Title>IT Certifications</Card.Title>
                    </Card>
                </div>
                <div className="skillImage">
                    <img className="im" src={data} />
                    <Card className="ncard">
                        <Card.Title>Data Science</Card.Title>
                    </Card>               
                </div>
            </div>
        </div>
    );
}

export default Skills