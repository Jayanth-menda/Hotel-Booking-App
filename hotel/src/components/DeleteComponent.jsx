import "../css/DeleteComponent.css";
import { useNavigate, useParams } from "react-router-dom";

function DeleteComponent() {
  const navigate = useNavigate();
  const { id } = useParams();

  const handleDelete = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/delete-hotel/${id}/`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Hotel deleted successfully!");
        navigate("/remove"); // Go back to list
      } else {
        alert("Failed to delete hotel. Please try again.");
      }
    } catch (error) {
      console.error("Error deleting hotel:", error);
      alert("Error deleting hotel. Please check console for details.");
    }
  };

  return (
    <div className="delete-container">
      <div className="delete-box">
        <h1 className="delete-title">REMOVE HOTEL FROM OUR SITE</h1>
        <p className="delete-message">
          Are you sure you want to delete this hotel from the website?
        </p>
        <div className="delete-buttons">
          <button className="cancel-btn" onClick={() => navigate("/remove")}>
            Cancel
          </button>
          <button className="yes-btn" onClick={handleDelete}>
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteComponent;
