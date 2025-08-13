import React from "react";
import { useLocation } from "wouter";


function IncubatorArea() {

    const [, setLocation] = useLocation();
    const navigate = (path: string) => {
        setLocation(path);
    };

    return (
        <div >
            <section id="incubators" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center flex-col">                <div className="flex flex-col items-center">
                    <h1 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-4">
                        Reach Thousands of Founders. List Your Incubator
                    </h1>
                    <ul className="list-disc text-xl text-gray-600 max-w-2xl mx-auto">
                        <li>Automated applications</li>
                        <li>Boost program visibility</li>
                    </ul>
                </div>
                    <div className="w-1/2 flex items-center mt-[30px]">
                        <button onClick={() => navigate("/apply")} className="w-1/2 h-[40px] rounded  max-w-2xl mx-auto text-xl bg-primary-blue hover:bg-accent-blue">
                            List Your Program
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
export default IncubatorArea;