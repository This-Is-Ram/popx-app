import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import Input from "../components/input";

const Register = () => {
    const navigate = useNavigate();

    return (
        <div className="phone">
            <div className="screen">

                <h2>Create your PopX account</h2>

                <Input label="Full Name" />
                <Input label="Phone number" />
                <Input label="Email address" />
                <Input label="Password" type="password" />
                <Input label="Company name" />

                <Button
                    text="Create Account"
                    onClick={() => navigate("/account")}
                />

            </div>
        </div>
    );
};

export default Register;