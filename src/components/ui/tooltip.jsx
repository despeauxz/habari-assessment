import React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import PropTypes from "prop-types";
import { cn } from "../../lib/utils";

const TooltipProvider = TooltipPrimitive.Provider;

const Tooltip = TooltipPrimitive.Root;

const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef(
    ({ className, sideOffset = 4, variant = "dark", ...props }, ref) => (
        <TooltipPrimitive.Content
            ref={ref}
            sideOffset={sideOffset}
            className={cn(
                "z-50 overflow-hidden rounded-md px-3 py-1 text-xs shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
                variant === "dark"
                ? "bg-gray-900 text-white border border-gray-700"
                : "bg-popover text-popover-foreground border",
                className
            )}
            {...props}
        />
  )
);

TooltipContent.displayName = TooltipPrimitive.Content.displayName;

TooltipContent.propTypes = {
    className: PropTypes.string,
    sideOffset: PropTypes.number,
    variant: PropTypes.oneOf(["dark", "light"]),
};

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
