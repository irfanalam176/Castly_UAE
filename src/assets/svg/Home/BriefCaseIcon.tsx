import * as React from "react"
import Svg, { G, Path, Defs, ClipPath, SvgProps } from "react-native-svg"

function BriefCaseIcon(props:SvgProps) {
  return (
    <Svg
      width={ props.width ?? 14}
      height={ props.height ??14}
      viewBox="0 0 14 14"
      fill="none"
      {...props}
    >
      <G clipPath="url(#clip0_1_3958)">
        <Path
          d="M5.031 1.313H8.97a.22.22 0 01.219.218v1.094H4.811V1.531a.22.22 0 01.22-.218zM3.5 1.53v1.094H1.75C.785 2.625 0 3.41 0 4.375V7h14V4.375c0-.965-.785-1.75-1.75-1.75H10.5V1.531C10.5.686 9.814 0 8.969 0H5.03C4.186 0 3.5.686 3.5 1.531zM14 7.875H8.75v.875a.874.874 0 01-.875.875h-1.75a.874.874 0 01-.875-.875v-.875H0v3.5c0 .965.785 1.75 1.75 1.75h10.5c.965 0 1.75-.785 1.75-1.75v-3.5z"
          fill={props.color??"#4B5563"}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_1_3958">
          <Path d="M0 0h14v14H0V0z" fill="#fff" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default BriefCaseIcon
