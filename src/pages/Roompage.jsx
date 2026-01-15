import ImageCards from "../component/ImageCards"
import PaymentCard from "../component/PaymentCard"

const RoomPage = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
      <div className="md:col-span-3">
        <ImageCards />
      </div>

      <PaymentCard />
    </div>
  );
};

export default RoomPage;
