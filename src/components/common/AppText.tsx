import React from 'react';
import { Text, TextProps } from 'react-native';

const AppText = ({ style, ...props }: TextProps) => (
  <Text {...props} allowFontScaling={false} maxFontSizeMultiplier={1} style={style} />
);

export default AppText;