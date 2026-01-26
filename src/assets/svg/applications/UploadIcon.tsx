import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"

const UploadIcon = (props: SvgProps) => (
  <Svg
    width={props.width??30}
    height={props.height??21}
    viewBox="0 0 30 21"
    fill="none"
    {...props}
  >
    <Path
      d="M6.75 21A6.752 6.752 0 0 1 4.51 7.88c-.005-.127-.01-.253-.01-.38C4.5 3.356 7.856 0 12 0c2.78 0 5.203 1.51 6.502 3.76A4.477 4.477 0 0 1 21 3a4.501 4.501 0 0 1 4.2 6.122A6 6 0 0 1 24 21H6.75Zm3.703-10.172a1.125 1.125 0 0 0 1.59 1.59l1.827-1.829v6.286c0 .623.502 1.125 1.125 1.125.624 0 1.125-.502 1.125-1.125v-6.286l1.828 1.828a1.125 1.125 0 0 0 1.59-1.59l-3.75-3.749a1.12 1.12 0 0 0-1.59 0l-3.75 3.75h.005Z"
      fill={props.color??"#9CA3AF"}
    />
  </Svg>
)

export default UploadIcon
