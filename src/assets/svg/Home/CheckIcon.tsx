import * as React from "react"
import Svg, { G, Path, Defs, ClipPath, SvgProps } from "react-native-svg"

function CheckIcon(props:SvgProps) {
  return (
    <Svg
      width={13}
      height={14}
      viewBox="0 0 13 14"
      fill="none"
      {...props}
    >
      <G clipPath="url(#clip0_1_4026)">
        <Path
          d="M11.993 2.882a.876.876 0 010 1.239l-7 7a.876.876 0 01-1.239 0l-3.5-3.5a.876.876 0 011.24-1.24l2.881 2.88 6.382-6.38a.876.876 0 011.239 0h-.003z"
          fill="#D97706"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_1_4026">
          <Path d="M0 0h12.25v14H0V0z" fill="#fff" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default CheckIcon
