import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const SearchInput = () => {
  return (
    <form className="flex-1 relative flex items-center">
      <Search className="size-6 absolute left-2" />
      <Input
        type="text"
        placeholder="Tìm kiếm sản phẩm"
        name="search input"
        className="pl-10"
      />
    </form>
  );
};

export default SearchInput;
