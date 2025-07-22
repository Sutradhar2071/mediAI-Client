import FeedbackList from "../participent/FeedbackList";
import BannerSlider from "../../Components/banner/BannerSlider";
import PopularCamps from "../participent/PopularCamps";
import WhyJoinSection from "../../Components/WhyJoinSection";
import useDocumentTitle from "../../hooks/useDocumentTitle";

const Home = () => {
  useDocumentTitle("MediAI- Home")
  return (
    <div>
      <BannerSlider />
      <PopularCamps></PopularCamps>

      <FeedbackList></FeedbackList>

      <WhyJoinSection></WhyJoinSection>
    </div>
  );
};

export default Home;
