import  MainLayout  from './layout/MainLayout/MainLayout.tsx'
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import Dashboard from "./pages/Dashboard.tsx";
import Account from "./pages/Account.tsx";
import Transfers from "./pages/Transfers.tsx";
import Cards from "./pages/Cards.tsx";
import Payments from "./pages/Payments.tsx";
import Investiments from "./pages/Investiments.tsx";


export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout/>}>
                    <Route index element={<Dashboard />}/>
                    <Route path="accounts" element={<Account/>}/>
                    <Route path="transfers" element={<Transfers/>}/>
                    <Route path="cards" element={<Cards/>}/>
                    <Route path="payments" element={<Payments/>}/>
                    <Route path="investiments" element={<Investiments/>}/>
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}