import { ScrollView, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { stackRoutes } from '../../../navigation/screenIds'
import ScreenWrapper from '../../../components/layout/ScreenWrapper'
import LogoHeader from '../../../components/logoHeader/LogoHeader'
import CustomText from '../../../components/text/CustomText'
import { colors } from '../../../utils/colors'
import { Fonts } from '../../../assets/fonts'
import CustomInput from '../../../components/textInput/CustomInput'
import InfoBanner from '../../../components/infoBanner/InfoBanner'
import CustomButton from '../../../components/button/CustomButton'
import { btmContainer } from '../../../utils/layout'
import { styles } from './style'
import { Dropdown } from 'react-native-element-dropdown';
import Icons from '../../../components/vectorIcons/Icons'
import { PANTS_SIZES, SHIRT_SIZES } from '../../../utils/array'
import { updateMeasurements } from '../../../api/ReadSection'
import { fetchUserProfile } from '../../../redux/reducers/userSlice'
import { useDispatch, useSelector } from 'react-redux'

export default function PersonalInfoScreen({ navigation }: any) {
    const [height, setHeight] = useState(0)
    const [weight, setWeight] = useState(0)
    const [shoeSize, setShoeSize] = useState(0)
    const [shirtSize, setShirtSize] = useState('')
    const [pantsSize, setPantsSize] = useState('')
    const [dressSize, setDressSize] = useState(0)
    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch()
    const { userData } = useSelector((state: any) => state.user)

    useEffect(() => {
        getUserData()
    }, [])

    const getUserData = async () => {
        if (userData?.measurements) {
            setHeight(userData?.measurements?.height)
            setWeight(userData?.measurements?.weight)
            setShoeSize(userData?.measurements?.shoeSize)
            const shirtOption = SHIRT_SIZES.find(item => item.label.toUpperCase() === (userData?.measurements?.shirtTopSize || '').toUpperCase());
            setShirtSize(shirtOption ? shirtOption.label : '');

            const pantsOption = PANTS_SIZES.find(item =>
                item.label.toString().toUpperCase() === (userData?.measurements?.pantsSize?.toString() || '').toUpperCase()
            );
            setPantsSize(pantsOption ? pantsOption.label : '');

            setDressSize(userData?.measurements?.dressSize)
        }
    };

    const updateUserInfo = async () => {
        setLoading(true);
        const payload = {
            height: Number(height),
            heightUnit: "cm",
            weight: Number(weight),
            weightUnit: "kg",
            shoeSize: Number(shoeSize),
            shoeSizeUnit: "EU",
            shirtTopSize: shirtSize,
            shirtTopSizeUnit: "US",
            pantsSize: Number(pantsSize),
            pantsSizeUnit: "US",
            dressSize: Number(dressSize),
            dressSizeUnit: "inch"
        }

        updateMeasurements({
            payload: payload,
            resolve: async (res: any) => {
                await dispatch(fetchUserProfile() as any);
                navigation.navigate(stackRoutes.PortfolioScreen)
                setLoading(false);
            },
            reject: (err: any) => {
                setLoading(false);
                console.log('error=======>>>>>', err);
            },
        });
    };

    const handleNavigation = () => {
        navigation.navigate(stackRoutes.PortfolioScreen)
    }
    return (
        <ScreenWrapper>
            <ScrollView style={styles.logoHeaderContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.body}>
                    <LogoHeader />
                    <CustomText
                        label={'Your Measurements'}
                        fontSize={30}
                        color={colors.black}
                        marginTop={48}
                        marginBottom={4}
                        fontFamily={Fonts.InriaSerif_Bold}
                        lineHeight={40}
                        textTransform={'capitalize'}
                    />
                    <CustomText
                        label={'Help brands find the perfect fit. These details increase your chances of getting booked.'}
                        fontSize={16}
                        color={colors.gray_1}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={40}
                    />
                    <View style={styles.inputContainer}>
                        <CustomInput
                            withLabel={'Height'}
                            leftIcon={true}
                            iconName={'ruler-vertical'}
                            iconFamily={'FontAwesome6'}
                            iconColor={colors.gray_2}
                            iconSize={20}
                            fontSize={14}
                            color={colors.white}
                            inputColor={colors.white}
                            labelFontFamily={Fonts.InriaSerif_Bold}
                            labelMarginBottom={7}
                            height={56}
                            width={'80%'}
                            borderColor={colors?.gray}
                            borderRadius={12}
                            backgroundColor={colors.white}
                            value={height ? height.toString() : ''}
                            onChangeText={setHeight}
                            placeholder={'170'}
                            borderWidth={2}
                            placeholderTextColor={colors?.gray_2}
                            paddingHorizontal={16}
                            keyboardType={'numeric'}
                        />
                        <View style={styles.unitContainer}>
                            <CustomText
                                label={'cm'}
                                fontSize={16}
                                color={colors.darkgray}
                                fontFamily={Fonts.Inter_Medium}
                                alignSelf={'center'}
                            />
                        </View>
                    </View>
                    <View style={styles.inputContainer}>
                        <CustomInput
                            withLabel={'Weight'}
                            leftIcon={true}
                            iconName={'weight-scale'}
                            iconFamily={'FontAwesome6'}
                            iconColor={colors.gray_2}
                            iconSize={20}
                            fontSize={14}
                            color={colors.white}
                            inputColor={colors.white}
                            labelFontFamily={Fonts.InriaSerif_Bold}
                            labelMarginBottom={7}
                            height={56}
                            width={'80%'}
                            borderColor={colors?.gray}
                            borderRadius={12}
                            backgroundColor={colors.white}
                            value={weight ? weight.toString() : ''}
                            onChangeText={setWeight}
                            placeholder={'65'}
                            borderWidth={2}
                            placeholderTextColor={colors?.gray_2}
                            paddingHorizontal={16}
                            keyboardType={'numeric'}
                        />
                        <View style={styles.unitContainer}>
                            <CustomText
                                label={'kg'}
                                fontSize={16}
                                color={colors.darkgray}
                                fontFamily={Fonts.Inter_Medium}
                                alignSelf={'center'}
                            />
                        </View>
                    </View>
                    <View style={styles.lineContainer}>
                        <View style={styles.line} />
                    </View>
                    <View style={styles.shoeSizeContainer}>
                        <View style={[styles.inputContainer, { marginBottom: 8 }]}>
                            <CustomInput
                                withLabel={'Shoe Size'}
                                leftIcon={true}
                                iconName={'shoe-prints'}
                                iconFamily={'FontAwesome6'}
                                iconColor={colors.gray_2}
                                iconSize={20}
                                fontSize={14}
                                color={colors.white}
                                inputColor={colors.white}
                                labelFontFamily={Fonts.InriaSerif_Bold}
                                labelMarginBottom={7}
                                height={56}
                                width={'80%'}
                                borderColor={colors?.gray}
                                borderRadius={12}
                                backgroundColor={colors.white}
                                value={shoeSize ? shoeSize.toString() : ''}
                                onChangeText={setShoeSize}
                                placeholder={'42'}
                                borderWidth={2}
                                placeholderTextColor={colors?.gray_2}
                                paddingHorizontal={16}
                                keyboardType={'numeric'}
                            />
                            <View style={styles.unitContainer}>
                                <CustomText
                                    label={'EU'}
                                    fontSize={16}
                                    color={colors.darkgray}
                                    fontFamily={Fonts.Inter_Medium}
                                    alignSelf={'center'}
                                />
                            </View>
                        </View>
                        <CustomText
                            label={'European sizing standard'}
                            fontSize={12}
                            color={colors.gray_4}
                            fontFamily={Fonts.Inter_Regular}
                        />
                    </View>
                    <CustomText
                        label={'Shirt / Top Size'}
                        fontSize={14}
                        color={colors.darkgray_1}
                        fontFamily={Fonts.InriaSerif_Bold}
                        marginBottom={7}
                    />
                    <Dropdown
                        containerStyle={{ backgroundColor: colors.white, borderColor: colors.gray, borderWidth: 1, borderRadius: 12 }}
                        itemTextStyle={{ color: colors.darkgray_1, textTransform: 'capitalize' }}
                        selectedTextStyle={{ color: colors.darkgray_1 }}
                        style={styles.dropdown}
                        data={SHIRT_SIZES}
                        labelField="label"
                        valueField="label"
                        placeholder="Select Size"
                        placeholderStyle={{ color: colors.darkgray_1 }}
                        value={shirtSize}
                        onChange={i => setShirtSize(i?.value)}
                        iconColor={colors.black}
                        activeColor={colors.gray}
                    />
                    <CustomText
                        label={'Pants / Bottom Size'}
                        fontSize={14}
                        color={colors.darkgray_1}
                        fontFamily={Fonts.InriaSerif_Bold}
                        marginTop={20}
                        marginBottom={7}
                    />
                    <Dropdown
                        containerStyle={{ backgroundColor: colors.white, borderColor: colors.gray, borderWidth: 1, borderRadius: 12 }}
                        itemTextStyle={{ color: colors.darkgray_1, textTransform: 'capitalize' }}
                        selectedTextStyle={{ color: colors.darkgray_1 }}
                        style={[styles.dropdown, { marginBottom: 20 }]}
                        data={PANTS_SIZES}
                        labelField="label"
                        valueField="label"
                        placeholder="Select Size"
                        placeholderStyle={{ color: colors.darkgray_1 }}
                        value={pantsSize}
                        onChange={i => setPantsSize(i?.value)}
                        iconColor={colors.black}
                        activeColor={colors.gray}
                    />
                    <CustomInput
                        withLabel={'Dress Size'}
                        leftIcon={true}
                        iconName={'person-dress'}
                        iconFamily={'FontAwesome6'}
                        iconColor={colors.gray_2}
                        iconSize={20}
                        fontSize={14}
                        color={colors.white}
                        inputColor={colors.white}
                        labelFontFamily={Fonts.InriaSerif_Bold}
                        labelMarginBottom={7}
                        height={56}
                        borderColor={colors?.gray}
                        borderRadius={12}
                        backgroundColor={colors.white}
                        value={dressSize ? dressSize.toString() : ''}
                        onChangeText={setDressSize}
                        placeholder={'38'}
                        borderWidth={2}
                        placeholderTextColor={colors?.gray_2}
                        paddingHorizontal={16}
                        marginBottom={8}
                        keyboardType={'numeric'}
                    />
                    <CustomText
                        label={'European sizing (e.g., 36, 38, 40)'}
                        fontSize={12}
                        color={colors.gray_4}
                        fontFamily={Fonts.Inter_Regular}
                        marginBottom={20}
                    />
                    <InfoBanner
                        containerbgColor={colors.lightBlue_2}
                        containerborderColor={colors.lightBlue_3}
                        containerMarginBottom={13}
                        headingFamily={Fonts.InriaSerif_Bold}
                        descriptionFamily={Fonts.Inter_Regular}
                        iconPadding={10}
                        iconColor={colors.gray_1}
                        iconBg={colors.lightBlue_3}
                        heading={'Why we ask'}
                        description={'Brands often need specific measurements for wardrobe fitting. Adding these details helps you match with more opportunities.'}
                    />
                </View>
                <View style={btmContainer.bottomContainer}>
                    <CustomButton
                        title={'Next'}
                        fontSize={16}
                        fontFamily={Fonts.Inter_SemiBold}
                        backgroundColor={colors.primary}
                        borderRadius={12}
                        textTransform={'none'}
                        onPress={() => updateUserInfo()}
                        disabled={!height || !weight || !shoeSize || !shirtSize || !pantsSize || !dressSize}
                        addOpacity={!height || !weight || !shoeSize || !shirtSize || !pantsSize || !dressSize}
                        loading={loading}
                    />
                    <TouchableOpacity onPress={() => handleNavigation()}>
                        <CustomText
                            label={"Skip for now"}
                            fontSize={16}
                            fontFamily={Fonts.Inter_Medium}
                            color={colors.gray_1}
                            alignSelf={'center'}
                            marginTop={26}
                        />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </ScreenWrapper>
    )
}