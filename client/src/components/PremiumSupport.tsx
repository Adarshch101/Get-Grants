import React from "react";



function PremiumSupport() {


    return (
        <div >
            <section id="presupport" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center flex-col">
                    <div className="flex flex-col items-center">
                        <h2 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Want to Increase Your Chances of Getting Funded?
                        </h2>
                    </div>
                    <div className="text-xl text-gray-600 max-w-2xl mx-auto">
                        <ul className="list-disc">
                            <li>Done-for-you Grant Application</li>
                            <li>Pitch Deck & Compliance Review</li>
                            <li>Access to 1:1 Expert Consultation</li>
                        </ul>
                    </div>
                    <div className="w-1/2 flex items-center mt-[30px]">
                        <button className="w-1/2 h-[40px] rounded  max-w-2xl mx-auto text-xl bg-primary-blue hover:bg-accent-blue">
                            Book Free Consultation
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
export default PremiumSupport;