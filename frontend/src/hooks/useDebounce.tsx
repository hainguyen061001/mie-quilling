import { useEffect, useState } from "react";

type Props = {
  value: string;
  delay: number;
};
const useDebounce = ({ value, delay }: Props) => {
  const [debounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceValue(value);
    });

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounceValue;
};

export default useDebounce;
