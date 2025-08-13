import React from "react";



function Founders() {



    return (
        <div >
            <section id="founders" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center flex-col">
                    <h1 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-4"> Founders Area</h1>
                    <div className="text-xl text-gray-600 max-w-2xl mx-auto">
                        <h2 className="text-2xl lg:text-2xl font-bold text-gray-900 mb-4">
                            Register/Login to
                        </h2>
                        <ul className="list-disc">
                            <li>Bookmark grants</li>
                            <li>Track deadlines</li>
                            <li>Receive WhatsApp/Email alerts</li>
                        </ul>
                    </div>
                    <div className="w-1/2 flex items-center mt-[30px]" >
                        <button className="w-1/2 h-[40px] rounded  max-w-2xl mx-auto text-xl bg-primary-blue hover:bg-accent-blue">
                            Create Your Free Founder Profile
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
export default Founders;