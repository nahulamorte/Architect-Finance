import  MainLayout  from './layout/MainLayout/MainLayout.tsx'
import { BrowserRouter, Route, Routes} from "react-router-dom";
import Dashboard from "./pages/Dashboard.tsx";


export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout/>}>
                    <Route index element={<Dashboard />}/>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}