import { Outlet } from "react-router-dom";
import Header from "../components/layout/header/Header";

const HomeLayout = () => {
    return (
        <div className="font-sora">
            <header className="w-11/12 mx-auto lg:w-10/12">
                <Header/>
            </header>
            <main className="w-11/12 mx-auto lg:w-10/12">
                <Outlet/>
            </main>
            <footer className="w-11/12 mx-auto lg:w-10/12">

            </footer>
        </div>
    );
};

export default HomeLayout;