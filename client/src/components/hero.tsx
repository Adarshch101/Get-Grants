import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Search, CheckCircle, MapPin } from "lucide-react";
import { useLocation } from "wouter";

export function Hero() {
  const [, setLocation] = useLocation();

  // ✅ On mount, scroll if requested
  useEffect(() => {
    const scrollTarget = localStorage.getItem("scrollTo");
    if (scrollTarget) {
      const el = document.getElementById(scrollTarget);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
          localStorage.removeItem("scrollTo");
        }, 100); // Ensure DOM is ready
      }
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navigate = (path: string) => {
    setLocation(path);
  };

  return (
    <section id="home" className="bg-light-blue py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="mb-12 lg:mb-0">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Discover
              <br />
              & Apply for Startup <span className="text-primary-blue">Grants</span>
              <br />
              <span className="text-primary-blue">& Incubator Programs</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              India’s go-to platform for early-stage funding and acceleration.”
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("grants")}
                className="bg-primary-blue hover:bg-accent-blue text-white px-6 py-3 font-medium"
              >
                <Search className="mr-2 h-4 w-4" />
                Explore Free Grants
              </Button>

              <Button
                onClick={() => navigate("/apply")}
                className="bg-primary-blue text-white hover:bg-blue-600 px-6 py-3 font-medium"
              >
                Apply with Support
              </Button>
              <Button
                onClick={() => navigate("/apply")}
                className="bg-primary-blue text-white hover:bg-blue-600 px-6 py-3 font-medium"
              >
                List your Program
              </Button>
            </div>

            <div className="mt-8 flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center">
                <div className=" flex h-30 w-40 text-green-500 mr-2">
                  <img src="https://th.bing.com/th/id/OIP.KstYlgDovoBE-hA8n159iwHaEW?w=302&h=180&c=7&r=0&o=7&dpr=1.2&pid=1.7&rm=3"/>
                  <img src="https://th.bing.com/th/id/OIP.17INAdqBpLMQJGTASnOM6gHaCg?w=333&h=118&c=7&r=0&o=5&dpr=1.2&pid=1.7"/>
                  <img src="https://th.bing.com/th/id/OIP.EDB_pIflIB1iBLdAv4qepgAAAA?w=233&h=94&c=7&r=0&o=7&dpr=1.2&pid=1.7&rm=3"/>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Professional team collaborating on startup planning"
              className="rounded-xl shadow-2xl w-full h-auto"
            />
            <div className="absolute bottom-4 right-4 bg-white rounded-lg p-4 shadow-lg">
              <div className="flex items-center text-green-600 font-semibold">
                <span className="text-xl">₹</span>
                <span className="text-sm ml-1">77,000+ Cr</span>
              </div>
              <p className="text-xs text-gray-500">Available Funding</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}