import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import Input from "../components/input.js";

const Login = () => {
    const navigate = useNavigate();

    return (
        <div className="phone">
            <div className="screen">

                <h2>Signin to your PopX account</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

                <Input label="Email Address" placeholder="Enter email address" />
                <Input label="Password" type="password" placeholder="Enter password" />

                <Button
                    text="Login"
                    onClick={() => navigate("/account")}
                />


                <button
                    className="secondary-btn"
                    onClick={() => navigate("/register")}
                >
                    Create an Account
                </button>

            </div>
        </div>
    );
};

export default Login;