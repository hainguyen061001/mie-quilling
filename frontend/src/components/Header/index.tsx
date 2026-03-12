import { ModeToggle } from "@/components/ModeToggle";
import WrapperContainer from "@/components/WrapperContainer";
import Image from "next/image";
import LOGO from "public/light-logo.webp";
import SearchInput from "@/components/Inputs/SearchInput";
import Notification from "@/components/Notification";
import Account from "@/components/Account";

const Header = () => {
  return (
    <WrapperContainer>
      <div className="flex items-center justify-between gap-8">
        <div className="flex items-center justify-center gap-2">
          <Image
            src={LOGO}
            alt="header-logo"
            width={60}
            height={40}
            className="w-15 h-10 object-contain"
          />
          <div className="font-bold uppercase text-green-100 text-xl whitespace-nowrap">
            MIE QUILLING
          </div>
        </div>
        <SearchInput />
        <Notification />
        <ModeToggle />
        <Account />
      </div>
    </WrapperContainer>
  );
};

export default Header;
