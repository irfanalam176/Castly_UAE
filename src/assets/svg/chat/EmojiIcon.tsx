import * as React from "react"
import Svg, { SvgProps, G, Path, Defs, ClipPath } from "react-native-svg"

const EmojiIcon = (props: SvgProps) => (
  <Svg
    width={18}
    height={18}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        d="M16.313 9A7.312 7.312 0 1 0 1.688 9a7.312 7.312 0 0 0 14.624 0ZM0 9a9 9 0 1 1 18 0A9 9 0 0 1 0 9Zm6.244 2.183A3.704 3.704 0 0 0 9 12.375a3.704 3.704 0 0 0 2.756-1.192.844.844 0 0 1 1.241 1.143 5.384 5.384 0 0 1-3.993 1.736 5.365 5.365 0 0 1-3.994-1.736.841.841 0 0 1 .049-1.192.841.841 0 0 1 1.192.05h-.007Zm-1.167-3.87a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm6.75-1.125a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25Z"
        fill="#4B5563"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path d="M0 0h18v18H0V0Z" fill="#fff" />
      </ClipPath>
    </Defs>
  </Svg>
)

export default EmojiIcon
