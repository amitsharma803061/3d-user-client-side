import reviewQuote from "../../assets/reviewQuote.png";

const ReviewCard = ({ review }) => {
  const { userName, review: test, user_photoURL, ratings } = review;
  return (
    <div className="bg-base-200 space-y-3 p-10 rounded-2xl">
      <img src={reviewQuote} alt="" />

      <h2 className="text-md font-bold">{test}</h2>
      <div className="flex items-center gap-5">
        <figure>
          <img src={user_photoURL} alt="" className="w-15 rounded-full" />
        </figure>
        <div className="space-y-1">
          <h2 className="text-sm font-bold">{userName}</h2>
          <h2 className="text-sm font-bold">{ratings}</h2>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
