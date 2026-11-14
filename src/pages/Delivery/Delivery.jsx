import delivery1 from "../../assets/live-tracking.png";
import delivery2 from "../../assets/safe-delivery.png";

const Delivery = () => {
  return (
    <div className="space-y-5">
      <div className="w-10/12 mx-auto bg-base-200 flex gap-15 rounded-2xl p-7">
        <img src={delivery1} alt="" />
        <div className="md:h-50 h-90 border-l-2 border-dashed border-black"></div>
        <div className="mt-13 space-y-2">
          <h2 className="text-2xl font-bold ">Live Parcel Tracking</h2>
          <p className="texr-sm text-gray-400">
            Stay updated in real-time with our live parcel tracking feature.
            From pick-up to delivery, monitor your shipment's journey and get
            <br /> instant status updates for complete peace of mind.
          </p>
        </div>
      </div>

      {/* 2 */}
      <div className="w-10/12 mx-auto bg-base-200 flex gap-15 rounded-2xl p-7">
        <img src={delivery2} alt="" />
        <div className="md:h-50 h-90 border-l-2 border-dashed border-black"></div>
        <div className="mt-13 space-y-2">
          <h2 className="text-2xl font-bold ">100% Safe Delivery</h2>
          <p className="texr-sm text-gray-400">
            We ensure your parcels are handled with the utmost care and
            delivered securely to their destination. Our reliable process <br />
            guarantees safe and damage-free delivery every time.
          </p>
        </div>
      </div>

      {/* 2 */}
      <div className="w-10/12 mx-auto bg-base-200 flex gap-15 rounded-2xl p-7">
        <img src={delivery2} alt="" />
        <div className="md:h-50 h-90 border-l-2 border-dashed border-black"></div>
        <div className="mt-13 space-y-2">
          <h2 className="text-2xl font-bold ">24/7 Call Center Support</h2>
          <p className="texr-sm text-gray-400">
            Our dedicated support team is available around the clock to assist
            you with any questions, updates, or delivery <br /> concerns—anytime
            you need us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Delivery;
