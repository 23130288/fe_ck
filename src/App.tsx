import {RouterProvider} from "react-router-dom";

import './App.css'
import './index.css'

import {router} from "./router/Router.tsx";
// import {importFlights} from "./imports_exports/importFlights.tsx";
function App() {
    return (
        <div className="app">
            <RouterProvider router={router}/>
            {/*<button onClick={importFlights}>aa</button>*/}
        </div>

    )
}

export default App