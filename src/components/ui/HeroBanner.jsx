import bannerImg from '../../assets/images/banner-main.png';

const HeroBanner = () => {
    return (
        <div className='flex justify-center p-10 bg-[url(../../assets/images/bg-shadow.png)]'>
            <div className='space-y-5'>
                <div className='flex justify-center'>
                <img className='w-40' src={bannerImg}/>
                </div>
                <h2 className='font-bold text-xl text-center'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
                <p className='text-center'>Beyond Boundaries Beyond Limits</p>
                <div className='flex justify-center'>
                <button className='btn'>Claim Free Credit</button>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner;