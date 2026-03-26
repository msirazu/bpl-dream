import { Helmet } from "react-helmet-async";

const Home = () => {
    return (
        <>
        <Helmet>
            <title>Home | BPL Dream</title>
            <meta name="description" content="bpl dream homepage"/>
        </Helmet>
        <div>
            this is homepage
        </div>
        </>
    );
};

export default Home;