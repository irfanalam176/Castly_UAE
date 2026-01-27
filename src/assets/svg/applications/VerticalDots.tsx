import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"

const VerticalDots = (props: SvgProps) => (
  <Svg
    width={props.width??5}
    height={ props.height??18}
    viewBox="0 0 5 18"
    fill="none"
    {...props}
  >
    <Path d="M4.5 18H0V0h4.5v18Z" stroke="#E5E7EB" />
    <Path
      d="M2.25 12.656a1.969 1.969 0 1 0 0 3.938 1.969 1.969 0 0 0 0-3.938Zm0-5.625a1.969 1.969 0 1 0 0 3.938 1.969 1.969 0 0 0 0-3.938Zm1.969-3.656a1.969 1.969 0 1 0-3.938 0 1.969 1.969 0 0 0 3.938 0Z"
      fill={props.color??"#374151"}
    />
  </Svg>
)

export default VerticalDots
