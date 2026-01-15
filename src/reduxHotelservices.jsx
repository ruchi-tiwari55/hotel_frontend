import Services from "./component/Services";
import ServicesCart from "./component/ServicesCart";

function reduxHotelservices() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Hotel Services</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Services />
        </div>
        <div>
          <ServicesCart />
        </div>
      </div>
    </div>
  );
}

export default reduxHotelservices;
