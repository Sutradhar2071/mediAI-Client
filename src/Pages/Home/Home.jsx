import FeedbackList from "../participent/FeedbackList";
import BannerSlider from "../../Components/banner/BannerSlider";
import PopularCamps from "../participent/PopularCamps";
import WhyJoinSection from "../../Components/WhyJoinSection";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import Support24_7Section from "../../Components/Support24_7Section";
import MissionVisionSection from "../../Components/MissionVisionSection";
import VIPLoyaltySection from "../../Components/VIPLoyaltySection ";
import ClientSuccessSection from "../../Components/ClientSuccessSection ";
import StickyContact from "../AvailableCamps/StickyContact";

const Home = () => {
  useDocumentTitle("MediAI- Home");
  return (
    <div>
      <BannerSlider />
      <PopularCamps></PopularCamps>

      <FeedbackList></FeedbackList>

      <WhyJoinSection></WhyJoinSection>

      <MissionVisionSection></MissionVisionSection>

      <VIPLoyaltySection></VIPLoyaltySection>

      <Support24_7Section></Support24_7Section>

      <ClientSuccessSection></ClientSuccessSection>

      <StickyContact></StickyContact>
    </div>
  );
};

export default Home;
