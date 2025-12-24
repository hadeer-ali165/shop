import Hero from '../Hero/Hero'
import CustomerReviews from '../Review/CustomerReviews'
import BrandStory from '../BrandStory'
import BestSellers from '../ProductCard/BestSellers'
import TestimonialSlider from '../TestimonialSlider/TestimonialSlider'

const Home = () => {
  return (
    <>
      <Hero />
      <CustomerReviews />
      <BrandStory />
      <BestSellers />
      <TestimonialSlider />
    </>
  );
};

export default Home;