import { StyleSheet, View } from 'react-native'
import React from 'react'
import CustomText from '../text/CustomText'
import { colors } from '../../utils/colors'
import { Fonts } from '../../assets/fonts'
import { SVG } from '../../assets/svg'
import Icons from '../vectorIcons/Icons'
import LinearGradient from 'react-native-linear-gradient';

export default function InfoBanner({
    iconPadding,
    iconHeight, iconWidth,
    containerPadding,
    containerbgColor,
    containerborderColor,
    containerMarginBottom,
    showIcon,
    heading,
    headingFamily,
    headingSize,
    description,
    descriptionFamily,
    descriptionSize,
    gradient
}: any) {
    const Wrapper: any = gradient ? LinearGradient : View
    return (
        <Wrapper
            {...(gradient && {
                colors: [colors.lightBlue_2, colors.lightBlue_4],
                start: { x: 0, y: 0 },
                end: { x: 1, y: 1 },
            })}
            style={[styles.container, {
                padding: containerPadding || 18,
                backgroundColor: containerbgColor,
                borderColor: containerborderColor,
                marginBottom: containerMarginBottom || 0
            }]}>
            <View style={[styles.leftSideContainer, { padding: iconPadding || 0, height: iconHeight || 40, width: iconWidth || 40 }]}>
                {showIcon ?
                    <SVG.iframe
                        width={14}
                        height={14}
                    />
                    :
                    <Icons
                        family={'FontAwesome6'}
                        name={'lightbulb'}
                        color={colors.white}
                        size={20}
                    />
                }
            </View>
            <View style={styles.rightSideContainer}>
                {heading &&
                    <CustomText
                        label={heading}
                        fontSize={headingSize || 14}
                        color={colors.darkgray_1}
                        fontFamily={headingFamily || Fonts.InriaSerif_Bold}
                    />
                }
                <CustomText
                    label={description}
                    fontSize={descriptionSize || 12}
                    color={colors.gray_1}
                    fontFamily={descriptionFamily || Fonts.InriaSerif_Bold}
                />
            </View>
        </Wrapper>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        borderRadius: 12,
        borderWidth: 1
    },
    leftSideContainer: {
        backgroundColor: colors.gray_1,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        borderRadius: 20
    },
    rightSideContainer: {
        flex: 1,
    }
})