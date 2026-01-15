import Rooms from "./components/Rooms";
import RoomsCart from "./components/RoomsCart";

function Availableroom() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Hotel Rooms</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Rooms />
        </div>
        <div>
          <RoomsCart />
        </div>
      </div>
    </div>
  );
}

export default Availableroom;
