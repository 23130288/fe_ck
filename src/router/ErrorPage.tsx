import {useNavigate} from "react-router";

import "../css/ErrorPage.css";
import gura from "../images/gawr_gura.png";

export default function ErrorPage() {
    const navigate = useNavigate();
    return (<div className="error-page flex vertical">
        <img className="gawr-gura" src={gura} alt=""/>
        <button onClick={() => navigate("/")}><i className="fa-solid fa-house"></i> Home is UwU</button>
    </div>);
}