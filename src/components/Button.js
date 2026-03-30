const Button = ({ text, onClick }) => {
    return (
        <button
            onClick={onClick}
            style={{
                width: "100%",
                padding: "12px",
                background: "#6c3cff",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                marginTop: "10px"
            }}
        >
            {text}
        </button>
    );
};

export default Button;