import ai_path from "./../../assets/ai-career@2x.webp"
import './ai.css'

function Ai() {
    return (
        <div id="aiPage">
            <div id="aitext">
                <div id="atext">
                    <h3>Reimagine your career in the AI era</h3>
                    <p>Future-proof your skills with Personal Plan. Get access to a variety of fresh content from real-world experts.</p>
                </div>
                <div>
                    <button id="abtn">Learn More</button>
                </div>
            </div>
            <img id="imggg" src={ai_path} />
        </div>
    );
}

export default Ai;