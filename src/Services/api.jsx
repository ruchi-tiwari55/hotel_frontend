import { useDispatch } from "react-redux";
import { addService } from "../redux/servicesCartSlice";
import servicesData from "../data/servicesData";

const Services = () => {
  const dispatch = useDispatch();

  return (
    <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
      {servicesData.map((service, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="text-4xl mb-2">{service.icon}</div>
          <h3 className="text-xl font-semibold">
            {service.name}
          </h3>
          <p className="text-gray-600 mb-4">
            {service.description}
          </p>

          <ul className="space-y-2">
            {service.details.map((d, i) => (
              <li
                key={i}
                className="flex justify-between items-center text-sm"
              >
                <span>{d.item}</span>
                <div className="flex items-center gap-3">
                  <span className="font-medium">
                    {d.price}
                  </span>
                  <button
                    onClick={() => dispatch(addService(d))}
                    className="bg-emerald-600 text-white px-3 py-1 rounded hover:bg-emerald-700"
                  >
                    Book
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Services;
