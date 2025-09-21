import auth from '../assets/auth.png';
import {useContext} from "react";
import {AppContext} from "../context/AppContext.jsx";

const Header = () => {

    const {userData} = useContext(AppContext);

    return (
        <div className="text-center d-flex flex-column align-items-center justify-content-center py-5 px-3" style = {{minHeight: "80vh"}}>
            <img src={auth} alt="header" width={120} className="mb-4" />

            <h5 className={"fw-semibold"}>
                Hola {userData ? userData.name : 'Lunarialover'} <span role={"img"} aria-label={"wave"}>👋</span>
            </h5>
            <h1 className={"fw-bold display-5 mb-3"}>Bienvenido a nuestro catálogo</h1>

            <p className={"text-muted fs-5 mb-4"} style = {{maxWidht: "80vh"}}>
                Vamos a iniciar con un producto y podrás establecer el registro
            </p>

            <button className={"btn btn-outline-dark rounded-pill px-4 py-2"}>
                ¡Vamos!
            </button>



        </div>

    )
}

export default Header;