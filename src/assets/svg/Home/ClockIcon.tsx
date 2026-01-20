import * as React from "react"
import Svg, { G, Path, Defs, ClipPath, SvgProps } from "react-native-svg"

function ClockIcon(props:SvgProps) {
  return (
    <Svg
      width={14}
      height={14}
      viewBox="0 0 14 14"
      fill="none"
      {...props}
    >
      <G clipPath="url(#clip0_1_4023)">
        <Path
          d="M7 0a7 7 0 110 14A7 7 0 017 0zm-.656 3.281V7c0 .219.11.424.292.547l2.625 1.75c.301.202.709.12.91-.183a.654.654 0 00-.182-.91L7.656 6.65V3.281A.655.655 0 007 2.625a.655.655 0 00-.656.656z"
          fill="#4B5563"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_1_4023">
          <Path d="M0 0h14v14H0V0z" fill="#fff" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default ClockIcon
