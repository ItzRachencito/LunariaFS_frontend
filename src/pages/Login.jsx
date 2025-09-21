import {Link, useNavigate} from "react-router-dom";
import logoShimano from '../assets/logo-shimano.svg';
import {useContext, useState} from "react";
import axios from "axios";
import {AppContext} from "../context/AppContext.jsx";
import {toast} from "react-toastify";

const Login = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const {backendURL, setIsLoggedIn, getUserData} = useContext(AppContext);
    const navigate = useNavigate();

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        axios.defaults.withCredentials = true;
        setLoading(true);
        try{
            if (isCreateAccount) {
                //register API
                const response = await axios.post(`${backendURL}/register`, {name, email, password});
                if (response.status === 201) {
                    navigate("/");
                    toast.success("Tu cuenta se ha creado con éxito");
                }
                else {
                    toast.error("Ups! Este correo electrónico ya se encuentra registrado");
                }
            }
            else {
                const response = await axios.post(`${backendURL}/login`, {email, password});
                if (response.status === 200) {
                    setIsLoggedIn(true);
                    getUserData();
                    navigate("/");
                }
                else {
                    toast.error("Tu correo o contraseña no son correctos")
                }
            }
        }
        catch(error){
            toast.error(error.response.data.message);
        }
        finally {
            setLoading(false);
        }

    }

    const [isCreateAccount, setIsCreateAccount] = useState(false);
    return (
        <div className="position-relative min-vh-100 d-flex justify-content-center align-items-center"
             style={{background: "linear-gradient(90deg, #6a5af9, #8268f9)", border: "none"}}>

            <div style={{position: "absolute", top: "20px", left: "30px", display: "flex", alignItems: "center"}}>
                <Link to={"/"} style={{
                    display: "flex",
                    gap : 10,
                    alignItems: "center",
                    fontWeight: "bold",
                    fontSize: "24px",
                    textDecoration: "none",
                }}>
                    <img src = {logoShimano} alt = "logo" height={100} width={100} />
                    <span className={"fw-bold fs-4 text-light"} >and Lunaria</span>
                </Link>

            </div>

            <div className={"card p-4"} style={{maxWidth: "400px", width: "100%"}}>
                <h2 className={"text-center mb-4"}>
                    {isCreateAccount ? "Crea tu cuenta Lunaria" : "Inicia sesión en Lunaria"}
                </h2>
                <form onSubmit={onSubmitHandler}>
                    {
                        isCreateAccount && (
                            <div className={"mb-3"}>
                                <label htmlFor={"name"} className={"form-label"}>Nombre</label>
                                <input
                                    type={"text"}
                                    id={"name"}
                                    className={"form-control"}
                                    placeholder={"Ingresa tu nombre"}
                                    required
                                    onChange={(e) => setName(e.target.value)}
                                    value={name}
                                />
                            </div>
                        )
                    }
                    <div className={"mb-3"}>
                        <label htmlFor={"email"} className={"form-label"}>Correo Electrónico</label>
                        <input
                            type={"text"}
                            id={"email"}
                            className={"form-control"}
                            placeholder={"Ingresa tu dirección de correo electrónico"}
                            required
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                        />
                    </div>
                    <div className={"mb-3"}>
                        <label htmlFor={"password"} className={"form-label"}>Contraseña</label>
                        <input
                            type={"password"}
                            id={"password"}
                            className={"form-control"}
                            placeholder={"Ingresa tu contraseña"}
                            required
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                        />
                    </div>
                    <div className={"flex justify-content-between mb-3"}>
                        <Link to={"/reset-password"} className={"text-decoration-none"}>
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>

                    <button type = {"submit"} className={"btn btn-primary w-100"} disabled={loading} >
                        {loading ? "Cargando..." : isCreateAccount ? "Crea tu cuenta" : "Inicia Sesión"}
                    </button>
                </form>

                <div className={"text-center mt-3"}>
                    <p className={"mb-0"}>
                        {isCreateAccount ?
                            (   <>
                                    ¿Ya tienes una cuenta? {"   "}
                                    <span
                                        onClick={() => setIsCreateAccount(false)}
                                        className={"text-decoration-underline"}
                                        style={{cursor : "pointer"}} >
                                        Inicia sesión Aquí
                                    </span>
                                </>
                            ): (
                                <>
                                    ¿Aún no tienes una cuenta? {"   "}
                                    <span
                                        onClick={() => setIsCreateAccount(true)}
                                        className={"text-decoration-underline"}
                                        style={{cursor : "pointer"}} >
                                        Crea una cuenta aquí
                                    </span>
                                </>
                            )
                        }
                    </p>
                </div>

            </div>

        </div>
    )
}

export default Login;