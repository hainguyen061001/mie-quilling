import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
};

const WrapperContainer = ({ children, className }: Props) => {
  return (
    <div className={cn("max-w-7xl mx-auto overflow-hidden", className)}>
      {children}
    </div>
  );
};

export default WrapperContainer;
