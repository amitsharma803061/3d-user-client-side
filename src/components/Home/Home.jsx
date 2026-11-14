import Banner from "../../pages/Banner/Banner";
import Brands from "../../pages/Brands/Brands";
import Customer from "../../pages/Customer/Customer";
import Delivery from "../../pages/Delivery/Delivery";
import HowWorks from "../../pages/HowWorks/HowWorks";
import OurServices from "../../pages/OurServices/OurServices";
import Question from "../../pages/Question/Question";
import Reviews from "../../pages/Reviews/Reviews";

const reviewsPromise = fetch("/reviews.json").then((res) => res.json());

const Home = () => {
  return (
    <div className="mt-10">
      <Banner></Banner>
      <HowWorks></HowWorks>
      <OurServices></OurServices>
      <Brands></Brands>
      <Delivery></Delivery>
      <Customer></Customer>
      <Reviews reviewsPromise={reviewsPromise}></Reviews>
      <Question></Question>
    </div>
  );
};

export default Home;
