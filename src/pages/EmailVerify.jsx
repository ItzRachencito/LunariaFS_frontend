import {Link, useNavigate} from "react-router-dom";
import logoShimano from '../assets/logo-shimano.svg';
import {useContext, useRef, useState} from "react";
import {AppContext} from "../context/AppContext.jsx";
import {toast} from "react-toastify";
import axios from "axios";

const EmailVerify = () => {

    const inputRef = useRef([]);
    const [loading, setLoading] = useState(false);
    const {getUserData, isLoggedIn, userData, backendURL} = useContext(AppContext);
    const navigate = useNavigate();

    const handleChange = (e, index) => {
        const value = e.target.value.replace(/\D/, "");
        e.target.value = value;
        if(value && index < 5){
            inputRef.current[index + 1].focus();
        }
    }

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
            inputRef.current[index - 1].focus();
        }
    }

    const handlePaste = (e) => {
        e.preventDefault();
        const paste = e.clipboardData.getData("text").slice(0, 6).split("");
        paste.forEach((digit, i) => {
            if(inputRef.current[i]) {
                inputRef.current[i].value = digit;
            }
        });
        const next = paste.length < 6 ? paste.length : 5;
        inputRef.current = [next].focus();
    }

    const handleVerify = async () => {
        const otp = inputRef.current = inputRef.current.map(input => input.value).join("");
        if(otp.length !==6){
            toast.error("El código debe tener 6 dígitos");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(backendURL + "/verify-your-email", {otp});
            if (response.status === 200) {
                toast.success("Tu correo electrónico ha sido verificado");
                getUserData();
                navigate("/");
            }
            else {
                toast.error("El código de 6 dígitos que ingresaste es incorrecto");
            }
        }
        catch(error) {
            toast.error("No hemos podido verificar tu código, inténtalo nuevamente");
        }
        finally {
            setLoading(false);
        }
    }


    return(
        <div className={"email-verify-container d-flex align-items-center justify-content-center vh-100 position-relative"}
            style={{background: "linear-gradient(90deg, #6a5af9, #8268f9",
                    borderRadius: "none"}}>

            <Link to={"/"} className={"position-absolute top-0 start-0 p-4 d-flex align-items-center gap-2 text-decoration-none"}>
                <img src={logoShimano} alt={"logo"} height={100} width={100}/>
                <span className={"fs-4 fw-semibold text-light"}>
                    and Lunaria
                </span>

            </Link>

            <div className={"p-5 rounded-4 shadow bg-white"} style={{width: "400px"}}>
                <h4 className={"text-center fw-bold mb-2"}>Verifica tu correo con tu código de 6 dígitos</h4>
                <p className={"text-center mb-4"}>
                    Ingresa el código de 6 dígitos que enviamos a tu correo electrónico
                </p>

                <div className={"d-flex justify-content-between gap-2 mb-4 text-center text-white-50 mb-2"}>
                    {[...Array(6)].map((_,i) => (
                        <input
                            key={i}
                            type="text"
                            maxLength={1}
                            className={"form-control text-center fs-4 otp-input"}
                            ref={(el) => (inputRef.current[i] = el)}
                            onChange={(e) => handleChange(e, i)}
                            onKeyDown={(e) => handleKeyDown(e, i)}
                            onPaste={handlePaste}
                        />
                    ))}
                </div>

                <button className={"btn btn-primary w-100 fw-semibold"} disabled={loading} onClick={handleVerify}>
                    {loading ? "Verifying" : "Verifica tu correo electrónico"}
                </button>

            </div>

        </div>
    )
}

export default EmailVerify;