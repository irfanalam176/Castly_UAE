import * as React from "react"
import Svg, { SvgProps, G, Path, Defs, ClipPath } from "react-native-svg"

const BellIcon = (props: SvgProps) => (
  <Svg
    width={ props.width || 18}
    height={props.height || 18}
    viewBox="0 0 18 18"
    fill="none"
    {...props}
  >
    <G
      clipPath="url(#a)"
      stroke={props.color || "#111827"}
      strokeWidth={1.499}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d="M7.698 15.744a1.499 1.499 0 0 0 2.597 0M2.446 11.49a.75.75 0 0 0 .553 1.255h11.995a.749.749 0 0 0 .555-1.254c-.997-1.028-2.054-2.12-2.054-5.493a4.498 4.498 0 1 0-8.997 0c0 3.373-1.057 4.465-2.052 5.492Z" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h17.993v17.993H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)

export default BellIcon
