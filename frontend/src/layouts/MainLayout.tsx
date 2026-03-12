import Header from "@/components/Header";

type Props = {
  children: React.ReactNode;
};
const MainLayout = ({ children }: Props) => {
  return (
    <div className="main-layout">
      <Header />
      {children}
    </div>
  );
};

export default MainLayout;
