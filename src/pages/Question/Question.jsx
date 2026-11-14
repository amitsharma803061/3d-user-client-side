import { HiArrowUpRight } from "react-icons/hi2";
import { Link } from "react-router";

const Question = () => {
  return (
    <div className="space-y-10 mb-10">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Frequently Asked Question (FAQ)</h2>
        <p className="text-sm text-gray-500">
          pEnhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce <br /> pain, and strengthen your
          body with ease!
        </p>
      </div>
      <div className="w-10/12 mx-auto space-y-2">
        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="my-accordion-2" defaultChecked />
          <div className="collapse-title font-semibold">
            How do I create an account?
          </div>
          <div className="collapse-content text-sm">
            Click the "Sign Up" button in the top right corner and follow the
            registration process.
          </div>
        </div>
        {/* 1111 */}
        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="my-accordion-2" />
          <div className="collapse-title font-semibold">
            I forgot my password. What should I do?
          </div>
          <div className="collapse-content text-sm">
            Click on "Forgot Password" on the login page and follow the
            instructions sent to your email.
          </div>
        </div>
        {/* 1111 */}

        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="my-accordion-2" />
          <div className="collapse-title font-semibold">
            How do I update my profile information?
          </div>
          <div className="collapse-content text-sm">
            Go to "My Account" settings and select "Edit Profile" to make
            changes.
          </div>
        </div>
        {/* 1111 */}

        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="my-accordion-2" />
          <div className="collapse-title font-semibold">
            How do I create an account?
          </div>
          <div className="collapse-content text-sm">
            Click the "Sign Up" button in the top right corner and follow the
            registration process.
          </div>
        </div>
        {/* 1111 */}

        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="my-accordion-2" />
          <div className="collapse-title font-semibold">
            I forgot my password. What should I do?
          </div>
          <div className="collapse-content text-sm">
            Click on "Forgot Password" on the login page and follow the
            instructions sent to your email.
          </div>
        </div>
        <div className="flex items-center justify-center gap-5 mt-5">
          <Link className="btn bg-[#dad72c] text-black border-none transition-all duration-300 hover:-translate-y-1 hover:bg-[#dad72c] hover:shadow-[0_0_20px_#dad72c,0_0_50px_#dad72c,0_0_100px_#dad72c]">
            See More FAQ'S
          </Link>
          <Link className="w-10 h-10 bg-black rounded-full">
            <HiArrowUpRight className="text-[#dad72c] text-3xl text-center font-bold ml-1 mt-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Question;
