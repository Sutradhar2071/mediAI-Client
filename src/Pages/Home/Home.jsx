import FeedbackList from "../participent/FeedbackList";
import BannerSlider from "../../Components/banner/BannerSlider";
import PopularCamps from "../participent/PopularCamps";
import WhyJoinSection from "../../Components/WhyJoinSection";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import Support24_7Section from "../../Components/Support24_7Section";
import MissionVisionSection from "../../Components/MissionVisionSection";

const Home = () => {
  useDocumentTitle("MediAI- Home")
  return (
    <div>
      <BannerSlider />
      <PopularCamps></PopularCamps>

      <FeedbackList></FeedbackList>

      <WhyJoinSection></WhyJoinSection>

      <MissionVisionSection></MissionVisionSection>

      <Support24_7Section></Support24_7Section>


    </div>
  );
};

export default Home;
