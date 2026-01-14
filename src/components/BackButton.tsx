import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "0.5em 1em",
        backgroundColor: "#f0f0f0",
        border: "1px solid #ccc",
        borderRadius: 6,
        cursor: "pointer",
        fontSize: "1em",
      }}
    >
      <FaArrowLeft /> Back to list
    </button>
  );
};

export default BackButton;
