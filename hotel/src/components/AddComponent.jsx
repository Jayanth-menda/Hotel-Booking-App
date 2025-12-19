import '../css/AddComponent.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddComponent() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        hname: '',
        cost: '',
        hrooms: '',
        pic: null,
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setFormData(prev => ({ ...prev, pic: e.target.files[0] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append('hname', formData.hname);
        data.append('cost', formData.cost);
        data.append('hrooms', formData.hrooms);
        data.append('pic', formData.pic);

        try {
            const response = await fetch('http://127.0.0.1:8000/api/addhotel/', {
                method: 'POST',
                body: data,
            });

            if (response.ok) {
                alert('Hotel added successfully!');
                navigate('/dashboard');
            } else {
                const errorData = await response.json();
                console.error(errorData);
                alert('Error adding hotel. Check console for details.');
            }
        } catch (error) {
            console.error(error);
            alert('Network error');
        }
    };

    return (
        <div className="add-container">
            <form onSubmit={handleSubmit}>
                <label>
                    Hotel Name:
                    <input type="text" name='hname' value={formData.hname} onChange={handleChange} required/>
                </label>
                <label>
                    Cost:
                    <input type="text" name='cost' value={formData.cost} onChange={handleChange} required/>
                </label>
                <label>
                    Number of Rooms:
                    <input type="text" name='hrooms' value={formData.hrooms} onChange={handleChange} required/>
                </label>
                <label>
                    Upload Image:
                    <input type="file" name='pic' onChange={handleFileChange} required/>
                </label>
                <button type="submit">ADD</button>
                <button type="button" onClick={() => navigate('/dashboard')}>BACK TO HOME</button>
            </form>
        </div>
    );
}

export default AddComponent;
