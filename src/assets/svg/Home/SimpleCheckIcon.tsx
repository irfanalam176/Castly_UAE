import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"

const SimpleCheckIcon = (props: SvgProps) => (
  <Svg
    width={14}
    height={14}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M19 7L9 17L5 13"
      stroke={props.color ?? "#FFFFFF"}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)

export default SimpleCheckIcon