import * as React from 'react';
import Svg, { SvgProps, G, Path, Defs, ClipPath } from 'react-native-svg';

const ClockOutlineIcon = (props: SvgProps) => (
  <Svg
    width={props.width ?? 14}
    height={props.height ?? 14}
    viewBox="0 0 14 14"
    fill="none"
    {...props}
  >
    <G clipPath="url(#clip)">
      <Path
        d="M12.688 7A5.688 5.688 0 1 1 1.312 7a5.688 5.688 0 0 1 11.376 0ZM0 7a7 7 0 1 0 14 0A7 7 0 0 0 0 7Zm6.344-3.719V7c0 .219.11.424.292.547l2.625 1.75c.301.202.709.12.91-.183a.654.654 0 0 0-.182-.91L7.656 6.65V3.281A.655.655 0 0 0 7 2.625a.655.655 0 0 0-.656.656Z"
        fill={props.color ?? '#4B5563'}
      />
    </G>
    <Defs>
      <ClipPath id="clip">
        <Path d="M0 0h14v14H0V0Z" />
      </ClipPath>
    </Defs>
  </Svg>
);

export default ClockOutlineIcon;
