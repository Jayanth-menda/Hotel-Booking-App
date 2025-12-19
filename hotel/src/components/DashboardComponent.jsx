import '../css/DashboardComponent.css';
import { useNavigate } from 'react-router-dom';
function DashboardComponent() {
    const navigate=useNavigate();
    return (
        <div className="dashboard-container">
            <h1>ADMIN PAGE</h1>
            <button className="dashboard-button" onClick={()=> navigate('/add')}>Add Hotel</button>
            <button className="dashboard-button" onClick={() => navigate('/remove')}>View Hotel</button>            
        </div>
    );
}

export default DashboardComponent;
