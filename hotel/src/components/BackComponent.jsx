import bch from '../Images/beach.png';
import { useNavigate } from 'react-router-dom';
import '../css/BackComponent.css'
function BackComponent(){
    const navigate = useNavigate();
    return(
        <div className='backcomponent'>
        <img src={bch} alt="" />
        <button onClick={() => navigate('/register')}>Get Started With Us</button>
        </div>
    );
}
export default BackComponent;