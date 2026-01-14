import React, { useMemo } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../../../utils/colors';
import CustomButton from '../../../components/button/CustomButton';
import { useDispatch, useSelector } from 'react-redux';
import { Fonts } from '../../../assets/fonts';
import { logout } from '../../../redux/reducers/userSlice';
import ScreenWrapper from '../../../components/layout/ScreenWrapper';
import NavBar from '../../../components/profile/NavBar';
import UserInfoCard from '../../../components/profile/UserInfoCard';
import SkillsCard from '../../../components/profile/SkillsCard';
import ProfileOption from '../../../components/profile/ProfileOption';
import { ROUTES } from '../../../services/routes';
import { correctSize } from '../../../utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DetailCard from '../../../components/profile/DetailsCard';
import CustomText from '../../../components/text/CustomText';
import Badge from '../../../components/badge/Badge';
import Icons from '../../../components/vectorIcons/Icons';
import InfoBanner from '../../../components/infoBanner/InfoBanner';
import { measurementsList, photosList } from '../../../utils/array';
import HighLightCard from '../../../components/highlightCard/HighLightCard';
import {styles} from "./style.js"
import { stackRoutes } from '../../../navigation/screenIds.js';
const UserProfile = ({navigation}:any) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state: any) => state.user);

  const userImage = useMemo(() => {
    if (userData?.imageUrl) return userData.imageUrl;
    const headshot = userData?.media?.find((m: any) => m.type === 'HEADSHOT');
    return headshot ? `${ROUTES.MEDIA_URL}${headshot.url}` : null;
  }, [userData]);

  const handleLogin = async () => {
    dispatch(logout());
    await AsyncStorage.setItem('isAuth', '');
  };


  const navigateTo=(path:string)=>{
      navigation.navigate(path)
  }

  return (
    <ScreenWrapper>
        <NavBar
          title="Profile Settings"
          hideLeftIcon={false}
          showRightIcon={true}
          rightIconName="check"
          rightIconFamily="FontAwesome6"
          rightIconColor={colors.black}
          rightButtonColor={colors.primary}
          onRightPress={() => {}}
        />
      <View style={styles.body}>
      

        <ScrollView 
        // style={styles.content} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false} 
        >
          <UserInfoCard
            name={userData?.name || 'User Name'}
            role={userData?.role || 'Talent'} // default role
            rating={4.8} // Dummy data as rating isn't in User interface yet
            reviews={24} // Dummy data
            image={userImage}
            onEditPress={() => {}}
          />

          <View style={{ marginTop: correctSize(16) }} />

          <DetailCard
            title="Photos & Portfolio"
            description={'8 photos uploaded'}
            icon={'images'}
            iconFamily={'FontAwesome6'}
            iconColor={colors.darkgray_1}
            logoColor={colors.lightBlue_3}
          >
            <View style={styles.photosContainer}>
              {photosList.map((item, key) => (
                <View style={styles.image}  key={item.id}>
                <Image source={item.img} style={styles.img} />
                </View>
              ))}
              <TouchableOpacity style={styles.addBtn}>
                <Icons
                  name="plus"
                  size={24}
                  color={colors.darkgray}
                  family="FontAwesome6"
                />
              </TouchableOpacity>
            </View>
          </DetailCard>

          <DetailCard
            title="Bio & Description"
            description={'Tell brands about yourself'}
            icon={'user'}
            iconFamily={'FontAwesome6'}
            iconColor={colors.purple}
            logoColor={colors.purple_2}
          >
            <View style={styles.description}>
              <CustomText
                fontSize={14}
                color={colors.darkgray}
                fontWeight={400}
                label="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised i"
              />
            </View>
          </DetailCard>

          <View>
            <SkillsCard
              skills={userData?.skills || []}
              onEditPress={() => {}}
            />
          </View>

          <DetailCard
            title="Measurements"
            description={'Physical details'}
            icon={'ruler-vertical'}
            iconColor={colors.orange}
            logoColor={colors.yellow_2}
          >
            <FlatList
              numColumns={3}
              scrollEnabled={false}
              columnWrapperStyle={{ marginBottom: 12 }}
              data={measurementsList}
              renderItem={({ item }) => (
                <View style={styles.measurmentBadge}>
                  <CustomText
                    label={item.lable}
                    color={colors.gray_4}
                    fontSize={12}
                  
                  />
                  <CustomText
                    label={item.value}
                    color={colors.darkgray_1}
                    fontSize={16}
                    fontFamily={Fonts.Inter_Bold}
                 
                  />
                </View>
              )}
              keyExtractor={item => item.id.toString()}
            />
          </DetailCard>

          <DetailCard
            title="Bank Details"
            description={'For secure payouts'}
            icon={'landmark'}
            iconColor={colors.darkGreen3}
            logoColor={colors.lightGreen_1}
          >
            <View style={styles.bankDetailCard}>
              <View style={styles.rowCenter}>
              <View style={styles.iconContainer}>
                <Icons
                  name={'landmark'}
                  size={20}
                  family={'FontAwesome6'}
                  color={colors.darkgray}
                />
              </View>
              <View>
                <CustomText
                  label={'Emirates NBD'}
                  color={colors.darkgray_1}
                  fontSize={14}
                  fontFamily={Fonts.Inter_Bold}
                />
                <CustomText
                  label={'•••• •••• •••• 4582'}
                  color={colors.gray_4}
                  fontSize={12}
                />
                </View>
              </View>

              <View style={styles.check}>
                <Icons
                  name={'check'}
                  size={18}
                  family={'FontAwesome6'}
                  color={colors.darkGreen3}
                />
              </View>
            </View>

            <InfoBanner
              gradient={false}
              containerbgColor={colors.lightBlue_2}
              containerborderColor={'transparent'}
              headingFamily={Fonts.Inter_Medium}
              descriptionFamily={Fonts.Inter_Regular}
              descriptionColor={colors.blue_3}
              iconColor={colors.blue_3}
              icon="shield-halved"
              showIcon={false}
              iconBg={'transparent'}
              iconHeight={20}
              iconWidth={20}
              description={'Your banking details are encrypted and secure.'}
              containerMarginBottom={16}
            />
          </DetailCard>

          <DetailCard
            title="KYC Verification"
            description={'Emirates ID verification'}
            icon={'id-card'}
            iconColor={colors.purple}
            logoColor={colors.purple_2}
            badgeText={'Verified'}
            badgeColor={colors.lightGreen_1}
            badgeTextColor={colors.darkGreen3}
          >
            <HighLightCard
            title={"Identity Verified"}
            description={"Your Emirates ID has been successfully verified"}
            subDescription={"Verified on: Dec 8, 2024"}
            icon={"circle-question"}

            >
               <View style={styles.divider} />
              <InfoBanner
                gradient={false}
                containerborderColor={'transparent'}
                headingFamily={Fonts.Inter_Medium}
                descriptionFamily={Fonts.Inter_Regular}
                descriptionColor={colors.green_5}
                iconColor={colors.green_5}
                showIcon={false}
                icon={'circle-info'}
                iconBg={'transparent'}
                iconHeight={20}
                iconWidth={20}
                containerPadding={1}
                description={'You can now receive direct payments from brands'}
              />
            </HighLightCard>
          </DetailCard>

          <View style={styles.optionsContainer}>
            <ProfileOption
              index={1}
              title="Notifications"
              subtitle="Manage your alerts"
              iconName="notifications"
              iconFamily="Ionicons"
              onPress={() => navigateTo(stackRoutes.Notifications)}
            />
            <ProfileOption
              index={2}
              title="Privacy & Security"
              subtitle="Account protection"
              iconName="lock-closed"
              iconFamily="Ionicons"
              onPress={() => {}}
            />
            <ProfileOption
              index={3}
              title="Help & Support"
              subtitle="Get assistance"
              iconName="help-circle"
              iconFamily="Ionicons"
              onPress={() =>{}}
            />
          </View>

          <View style={styles.logoutContainer}>
            <ProfileOption
              index={4}
              title="Log Out"
              iconName="log-out-outline"
              iconFamily="Ionicons"
              backgroundColor="#FEF2F2" // Light red bg for the whole card
              danger={true}
              onPress={() => handleLogin()}
            />
          </View>
        </ScrollView>
      </View>
    </ScreenWrapper>
  );
};


export default UserProfile;
