import { ModeToggle } from "@/components/ModeToggle";
import WrapperContainer from "@/components/WrapperContainer";
import Image from "next/image";
import LOGO_IMG from "public/light-logo.webp";
import SearchInput from "@/components/Inputs/SearchInput";
import Notification from "@/components/Notification";
import Account from "@/components/Account";
import Link from "next/link";

const Header = () => {
  return (
    <WrapperContainer className="flex items-center justify-between gap-8 py-4">
      <Link href="/" className="block">
        <div className="flex items-center gap-2">
          <Image
            src={LOGO_IMG}
            alt="header-logo"
            width={60}
            height={40}
            className="w-15 h-10"
          />
          <div className="font-bold uppercase text-green-100 text-xl whitespace-nowrap">
            MIE QUILLING
          </div>
        </div>
      </Link>
      <SearchInput />
      <Notification />
      <ModeToggle />
      <Account />
    </WrapperContainer>
  );
};

export default Header;
