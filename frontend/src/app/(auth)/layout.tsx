type Props = {
  children: React.ReactNode;
};

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="bg-[#fef5ec] w-full h-screen flex flex-col">
      <div>Header</div>
      <div className="flex-1 flex items-center justify-center">
        <div className="bg-white shadow w-[440px] h-[600px] rounded-md p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
