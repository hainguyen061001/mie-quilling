import { Button, BUTTON_VARIANTS } from "@/components/BaseButton";
import WrapperContainer from "@/components/WrapperContainer";

const HomePage = () => {
  return (
    <WrapperContainer>
      <Button variant={BUTTON_VARIANTS.DEFAULT}>Click me</Button>
      <div></div>
    </WrapperContainer>
  );
};

export default HomePage;
