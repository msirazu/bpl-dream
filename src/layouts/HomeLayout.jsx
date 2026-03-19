import { Outlet } from "react-router-dom";
import Header from "../components/header/Header";

const HomeLayout = () => {
    return (
        <div>
            <header>
                <Header/>
            </header>
            <main>
                <Outlet/>
            </main>
            <footer>

            </footer>
        </div>
    );
};

export default HomeLayout;