import * as React from "react"
import Svg, { SvgProps, G, Path, Defs, ClipPath } from "react-native-svg"

const BookMarkIcon = (props: SvgProps) => (
  <Svg
    width={12}
    height={16}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        d="M0 1.5A1.5 1.5 0 0 1 1.5 0v13.794l4.066-2.903a.746.746 0 0 1 .872 0l4.062 2.903V1.5h-9V0h9A1.5 1.5 0 0 1 12 1.5v13.75a.75.75 0 0 1-1.184.61L6 12.421l-4.816 3.437A.75.75 0 0 1 0 15.25V1.5Z"
        fill="#4B5563"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path d="M0 0h12v16H0V0Z" fill="#fff" />
      </ClipPath>
    </Defs>
  </Svg>
)

export default BookMarkIcon
