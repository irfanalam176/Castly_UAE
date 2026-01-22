import * as React from "react"
import Svg, { SvgProps, G, Path, Defs, ClipPath } from "react-native-svg"

const UserIcon = (props: SvgProps) => (
  <Svg
    width={props.width??18}
    height={props.height??20}
    viewBox="0 0 18 20"
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        d="M8.75 10.25a5.218 5.218 0 0 1-3.637-1.464A4.93 4.93 0 0 1 3.607 5.25a4.93 4.93 0 0 1 1.506-3.536A5.218 5.218 0 0 1 8.75.25c1.364 0 2.672.527 3.636 1.464a4.93 4.93 0 0 1 1.507 3.536 4.93 4.93 0 0 1-1.507 3.536A5.218 5.218 0 0 1 8.75 10.25Zm-.599 4.031-.747-1.21c-.257-.419.052-.946.55-.946h1.588c.498 0 .807.531.55.945l-.747 1.211 1.342 4.84 1.446-5.738a.595.595 0 0 1 .72-.442c2.816.688 4.897 3.164 4.897 6.11 0 .664-.555 1.199-1.233 1.199H11.22a.648.648 0 0 1-.233-.043l.012.043H6.5l.012-.043a.664.664 0 0 1-.233.043H.983c-.679 0-1.233-.54-1.233-1.2 0-2.948 2.085-5.425 4.898-6.109a.601.601 0 0 1 .719.442l1.446 5.738 1.342-4.84h-.004Z"
        fill={props.color??"#4B5563"}
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path d="M0 0h17.5v20H0V0Z" fill="#fff" />
      </ClipPath>
    </Defs>
  </Svg>
)

export default UserIcon
