import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "outline-none bg-gray-10 rounded-lg border border-transparent hover:border-green-100 focus:border-green-100 w-full px-4 py-2 text-sm font-normal focus:bg-white",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
