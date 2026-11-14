import locatin from "../../assets/location-merchant.png";
import card from "../../assets/be-a-merchant-bg.png";

const Customer = () => {
  return (
    <div className="w-10/12 mx-auto bg-[#03373D] rounded-2xl mt-30">
      <img src={card} alt="" />

      <div className="grid grid-cols-1 md:grid-cols-2 p-20">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold text-white">
            Merchant and Customer Satisfaction <br /> is Our First Priority
          </h2>
          <p className="text-md text-gray-300">
            We offer the lowest delivery charge with the highest value along
            with <br />
            100% safety of your product. Pathao courier delivers your parcels in
            every <br /> corner of Bangladesh right on time.
          </p>
          <div className="space-x-3 mt-5">
            <button className="btn bg-[#CAEB66] border-none text-lg rounded-4xl">
              Become a Merchant
            </button>
            <button className="btn bg-[#03373D] text-lg text-[#CAEB66] rounded-4xl">
              Earn with ZapShift Courier
            </button>
          </div>
        </div>
        <div className="mb-10">
          <img src={locatin} alt="location-merchant" />
        </div>
      </div>
    </div>
  );
};

export default Customer;
