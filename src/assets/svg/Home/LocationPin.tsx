import * as React from "react"
import Svg, { G, Path, Defs, ClipPath, SvgProps } from "react-native-svg"

function LocationPin(props:SvgProps) {
  return (
    <Svg
      width={9}
      height={12}
      viewBox="0 0 9 12"
      fill="none"
      {...props}
    >
      <G clipPath="url(#clip0_1_4035)">
        <Path
          d="M5.055 11.7C6.258 10.195 9 6.548 9 4.5a4.501 4.501 0 00-9 0c0 2.048 2.742 5.695 3.945 7.2a.708.708 0 001.11 0zM4.5 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3z"
          fill="#6B7280"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_1_4035">
          <Path d="M0 0h9v12H0V0z" fill="#fff" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default LocationPin
