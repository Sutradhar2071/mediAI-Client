import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import FeedbackList from "../participent/FeedbackList";
import BannerSlider from "../../Components/banner/BannerSlider";
import PopularCamps from "../participent/PopularCamps";
import WhyJoinSection from "../../Components/WhyJoinSection";

const Home = () => {
  const axiosSecure = useAxiosSecure();

  const {
    data: camps = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["camps"],
    queryFn: () => axiosSecure.get("/api/camps").then((res) => res.data),
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading camps.</div>;

  return (
    <div>
      <BannerSlider />

      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {camps.map((camp) => (
          <div key={camp._id} className="border rounded p-4 shadow">
            <h2 className="font-bold mb-2">{camp.campName}</h2>
            <FeedbackList campId={camp._id} />
          </div>
        ))}
      </div>
      <PopularCamps></PopularCamps>
      <WhyJoinSection></WhyJoinSection>
    </div>
  );
};

export default Home;
