import main_image from './../../assets/5ab81bd5-af55-4235-9f1e-07cdc7ce0b93.jpg'
import './offer.css'
import Card from 'react-bootstrap/Card';

function Offer() {
    return (
        <div className="offerPage fluid">
            <img src={main_image} className="mainImage"/>
            <Card id="offerCard">
                <Card.Title id="ctitle">Learn more, spend less — Black Friday Sale from E£279.99</Card.Title>
                <Card.Text id="ctext">Sitewide savings on thousands of courses. Ends Nov 28.</Card.Text>
            </Card>
        </div>
    );
}

export default Offer;