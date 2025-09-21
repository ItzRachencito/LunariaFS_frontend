import logoShimano from '../assets/logo-shimano.svg';
import {useNavigate} from "react-router-dom";
import {useContext, useEffect, useRef, useState} from "react";
import {AppContext} from "../context/AppContext.jsx";
import axios from "axios";
import {toast} from "react-toastify";

const Menubar = () => {

    const navigate = useNavigate();
    const {userData, backendURL, setUserData, setIsLoggedIn} = useContext(AppContext);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        }
    },[]);

    const handleLogout = async () => {
        try{
            axios.defaults.withCredentials = true;
            const response = await axios.post(backendURL + "/logout");
            if (response.status === 200) {
                setIsLoggedIn(false);
                setUserData(false);
                navigate("/")
            }
        } catch (error) {
            toast.error(error.response.data.message);
        }
    }

    const sendVerificationOtp = async () => {
        try{
            axios.defaults.withCredentials = true;
            const response = await axios.post(backendURL + "/send-otp");
            if (response.status === 200) {
                navigate("/verify-your-email");
                toast.success("Hemos enviado el código de 6 dígitos a tu dirección de correo electrónico");
            }
            else {
                toast.error("No hemos podido enviar el código de 6 dígitos")
            }
        }
        catch(error) {
            toast.error(error.response.data.message);
        }
    }

    return (
        <nav className="navbar bg-white px-5 py-4 d-flex justify-content-between align-items-center">

            <div className="d-flex align-items-center gap-2">

                <img src={logoShimano} alt="logo" width={100} height={100} />
                <span className="fw-bold fs-4 text-dark" > and Lunaria</span>
                
            </div>

            {userData ? (
                <div className={"position-relative"} ref={dropdownRef}>
                    <div className={"bg-dark text-white rounded-circle d-flex justify-content-center align-items-center"}
                        style = {{
                            width: "40px",
                            height: "40px",
                            cursor: "pointer",
                            userSelect: "none",
                    }}
                        onClick={() => setDropdownOpen((prev) => !prev)}
                    >
                        {userData.name[0].toUpperCase()}
                    </div>
                    {dropdownOpen && (
                        <div className={"position-absolute shadow gb-white rounded p-2"}
                            style = {{
                                top: "50px",
                                right: 0,
                                zIndex: 100,
                            }}
                        >
                            {!userData.isAccountVerified && (
                                <div className={"dropdown-item py-1 px-2"} style={{cursor: "pointer"}} onClick={sendVerificationOtp}>
                                    Verifica tu correo electrónico
                                </div>
                            )}

                            <div className={"dropdown-item py-1 px-2 text-danger"} style={{cursor: "pointer"}}
                                onClick={handleLogout}>
                                Cierra sesión
                            </div>
                        </div>
                    )}
                </div>

                ) : (
                    <div className="btn btn-outline-dark rounded-pill px-3" onClick={() =>  navigate("/login")}>
                        Login <i className="bi bi-arrow-right ms-2"></i>/
                    </div>


                )}



        </nav>
    )
}

export default Menubar;