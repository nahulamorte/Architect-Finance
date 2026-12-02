import Sidebar from '../Sidebar/Sidebar.tsx';
import TopHeader from '../TopHeader/TopHeader.tsx';
import { Outlet } from 'react-router-dom';

export default function MainLayout() {
    return (
        <>
            <Sidebar/>
            <TopHeader/>
            <main className="main-content">
                <Outlet/>
            </main>
        </>
    )
}