import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductsPage() {
  let imgUrl = "/images/kite.png";
  let prodName = "Kite";
  let prodDesc =
    "Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.";
  let tryDemo = "Try Demo";
  let learnMore = "Learn More";
  let play = "/images/googlePlayBadge.svg";
  let app = "/images/appstoreBadge.svg";
  return (
    <>
      <Hero />
      <LeftSection
        imageURL={imgUrl}
        productName={prodName}
        productDescription={prodDesc}
        tryDemo={tryDemo}
        learnMore={learnMore}
        playStore={play}
        appStore={app}
      />
      <RightSection />
      <Universe />
    </>
  );
}

export default ProductsPage;
