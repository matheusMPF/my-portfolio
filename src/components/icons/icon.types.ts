import type { SVGProps } from "react";

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  "height" | "width"
> {
  size?: number;
}
