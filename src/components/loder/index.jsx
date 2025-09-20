"use client";
import { Commet } from 'react-loading-indicators'

const Loader = () => {
    return (
        <div className='flex justify-center items-center h-full'>
            <Commet variant="bounce" color={["#2F549A", "#79c6cf", "#B9CF3E", "#ef5f2a"]} size="medium" text="" textColor="" />
        </div>

    );

}

export default Loader;
