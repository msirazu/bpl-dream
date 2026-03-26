import { Helmet } from "react-helmet-async";
import HeroBanner from "../../components/ui/HeroBanner";

const Home = () => {
    return (
        <>
        <Helmet>
            <title>Home | BPL Dream</title>
            <meta name="description" content="bpl dream homepage"/>
        </Helmet>
        <div>
            <HeroBanner/>
        </div>
        </>
    );
};

export default Home;