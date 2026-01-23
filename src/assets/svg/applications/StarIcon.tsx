import * as React from "react"
import Svg, { SvgProps, G, Path, Defs, ClipPath } from "react-native-svg"

const StarIcon = (props: SvgProps) => (
  <Svg
    width={props.width??16}
    height={props.height??14}
    viewBox="0 0 16 14"
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        d="M8.665.492a.876.876 0 0 0-1.575 0L5.332 4.11l-3.927.58A.873.873 0 0 0 .92 6.176l2.849 2.82-.673 3.983a.878.878 0 0 0 1.277.919l3.508-1.873 3.509 1.873a.875.875 0 0 0 1.277-.919l-.676-3.984 2.85-2.82a.874.874 0 0 0-.487-1.487l-3.93-.58L8.665.493Z"
        fill={props.color??"#fff"}
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path d="M0 0h15.75v14H0V0Z" fill={props.color??"#fff"} />
      </ClipPath>
    </Defs>
  </Svg>
)

export default StarIcon
