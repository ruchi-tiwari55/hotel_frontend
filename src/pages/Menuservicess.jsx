import MenuServices from "../component/MenuServices";
import PaymentCard from "../component/PaymentCard"

const  Menuservicess= () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
      <div className="md:col-span-3">
        <MenuServices />
      </div>

      <PaymentCard />
    </div>
  );
};

export default Menuservicess;
