const Input = ({ label, type = "text", placeholder }) => {
    return (
        <div style={{ marginBottom: "15px" }}>
            <label style={{ color: "#6c3cff", fontSize: "12px" }}>{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    marginTop: "5px"
                }}
            />
        </div>
    );
};

export default Input;