import { useDispatch } from "react-redux";
import { addService } from "../redux/servicesCartSlice";
import servicesData from "../data/servicesData";

const Services = () => {
  const dispatch = useDispatch();

  return (
    <div className="p-6 bg-gray-50">
      <h2 className="text-3xl font-bold mb-6">🏨 Hotel Services</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold">
              {service.icon} {service.name}
            </h3>

            <p className="text-sm text-gray-500 mb-4">
              {service.description}
            </p>

            {service.details.map((d, i) => (
              <div
                key={i}
                className="flex justify-between items-center mb-2"
              >
                <span>{d.item}</span>
                <button
                  onClick={() =>
                    dispatch(
                      addService({
                        service: service.name,
                        item: d.item,
                        price: d.price,
                      })
                    )
                  }
                  className="bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-blue-700"
                >
                  Add {d.price}
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
