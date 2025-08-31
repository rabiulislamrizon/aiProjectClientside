import { Helmet } from "react-helmet";
import SelectPackage from "../components/AiHomePage/SelectPackage";
import BannerSection from "../components/YouTubeThumbnailHome/BannerSection";
import FeaturesSection from "../components/YouTubeThumbnailHome/FeaturesSection";
import AboutSection from "../components/YouTubeThumbnailHome/AboutSection";
import ContactSection from "../components/YouTubeThumbnailHome/ContactSection";

const Home = () => {
  return (
    <main>
      <Helmet>
        <title>Create Eye-Catching YouTube Thumbnails Instantly with AI</title>
        <meta
          name="description"
          content="Generate stunning YouTube thumbnails in seconds using AI. No design skills needed – boost your views, click-through rate, and grow your channel faster with our smart thumbnail maker."
        />
        <meta
          name="keywords"
          content="YouTube thumbnail generator, AI thumbnail maker, create YouTube thumbnails, thumbnail design tool, AI YouTube tool"
        />
        <meta
          property="og:title"
          content="Create Eye-Catching YouTube Thumbnails Instantly with AI"
        />
        <meta
          property="og:description"
          content="Design professional YouTube thumbnails in seconds. AI-powered, customizable, and optimized for clicks to help you grow your channel."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://res.cloudinary.com/dbcpfy04c/image/upload/v1756375104/og_1_dicf7y.png" />
        <meta property="og:url" content="https://coverlore.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI YouTube Thumbnail Generator" />
        <meta
          name="twitter:description"
          content="Generate stunning, click-worthy YouTube thumbnails instantly with AI. Boost your CTR and grow your channel faster."
        />
        <meta name="twitter:image" content="https://res.cloudinary.com/dbcpfy04c/image/upload/v1756375104/og_1_dicf7y.png" />
      </Helmet>

      <BannerSection />
      <FeaturesSection />
      <AboutSection />
      <SelectPackage />
      <ContactSection />
    </main>
  );
};

export default Home;
