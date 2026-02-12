import React, { useMemo } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';
import { colors } from '../../utils/colors';
import CustomButton from '../../components/comman/CustomButton.js';
import { useDispatch, useSelector } from 'react-redux';
import { Fonts } from '../../assets/fonts';
import { logout } from '../../redux/reducers/userSlice';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import NavBar from '../../components/comman/NavBar';
import UserInfoCard from '../../components/profile/UserInfoCard';
import SkillsCard from '../../components/profile/SkillsCard';
import ProfileOption from '../../components/profile/ProfileOption';
import { ROUTES } from '../../services/routes';
import { correctSize } from '../../utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DetailCard from '../../components/profile/DetailsCard';
import Icons from '../../components/vectorIcons/Icons';
import InfoBanner from '../../components/comman/InfoBanner';
import { measurementsList, photosList } from '../../utils/array';
import { stackRoutes } from '../../navigation/screenIds';
import BankDetailsCard from '../../components/comman/BankDetailsCard';
import HighLightCard from '../../components/comman/HighLightCard';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const UserProfile = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state: any) => state.user);

  const userImage = useMemo(() => {
    if (userData?.imageUrl) return userData.imageUrl;
    const headshot = userData?.media?.find((m: any) => m.type === 'HEADSHOT');
    return headshot ? `${ROUTES.MEDIA_URL}${headshot.url}` : null;
  }, [userData]);

  const handleLogin = async () => {
    dispatch(logout());
    await GoogleSignin.signOut()
    await AsyncStorage.setItem('isAuth', '');
  };

  const navigateTo = (path: string) => {
    navigation.navigate(path);
  };

  return (
    <ScreenWrapper>
      <NavBar
        title="Profile Settings"
        hideLeftIcon={true}
        showRightIcon={false}
        rightIconName="check"
        rightIconFamily="FontAwesome6"
        rightIconColor={colors.black}
        rightButtonColor={colors.primary}
        onRightPress={() => {}}
      />

      <View style={styles.body}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <UserInfoCard
            name={userData?.name || 'User Name'}
            role={userData?.role || 'Talent'}
            rating={4.8}
            reviews={24}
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
              {photosList.map(item => (
                <View style={styles.photoItem} key={item.id}>
                  <Image source={item.img} style={styles.photoImage} />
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
              <Text style={styles.bioText}>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised i
              </Text>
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
              columnWrapperStyle={styles.measurementRow}
              data={measurementsList}
              renderItem={({ item }) => (
                <View style={styles.measurmentBadge}>
                  <Text style={styles.measurementLabel}>{item.lable}</Text>
                  <Text style={styles.measurementValue}>{item.value}</Text>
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
            <BankDetailsCard
              title="Emirates NBD"
              description="•••• •••• •••• 4582"
            />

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
              containerMarginBottom={correctSize(16)}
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
              title={'Identity Verified'}
              description={'Your Emirates ID has been successfully verified'}
              subDescription={'Verified on: Dec 8, 2024'}
              icon={'circle-question'}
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
              onPress={() => {navigateTo(stackRoutes.HelpCenter)}}
            />
          </View>

          <View style={styles.logoutContainer}>
            <ProfileOption
              index={4}
              title="Log Out"
              iconName="log-out-outline"
              iconFamily="Ionicons"
              backgroundColor={colors.light_red}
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

const styles = StyleSheet.create({
  body: {
    backgroundColor: colors.lightBlue_5,
  },
  content: {
    marginTop: correctSize(12),
    paddingHorizontal: correctSize(24),
    paddingBottom: correctSize(50),
  },
  optionsContainer: {
    marginTop: correctSize(16),
    gap: correctSize(5),
  },
  logoutContainer: {
    marginTop: correctSize(20),
    marginBottom: correctSize(40),
  },
  description: {
    backgroundColor: colors.lightBlue_5,
    padding: correctSize(16),
    borderRadius: correctSize(12),
  },
  bioText: {
    fontSize: 14,
    color: colors.darkgray,
    fontWeight: '400',
  },
  bagesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  measurmentBadge: {
    backgroundColor: colors.lightBlue_5,
    borderRadius: 12,
    padding: correctSize(12),
    marginRight: correctSize(12),
    flex: 1,
  },
  measurementRow: {
    marginBottom: correctSize(12),
  },
  measurementLabel: {
    color: colors.gray_4,
    fontSize: 12,
  },
  measurementValue: {
    color: colors.darkgray_1,
    fontSize: 16,
    fontFamily: Fonts.Inter_Bold,
  },
  bankDetailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.lightBlue_5,
    padding: correctSize(16),
    borderRadius: correctSize(12),
    marginBottom: correctSize(12),
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    elevation: 2,
    marginRight: correctSize(12),
  },
  cardHeader: {
    flexDirection: 'row',
  },
  photosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  photoItem: {
    flex: 1,
    aspectRatio: 1,
    marginRight: correctSize(8),
    borderRadius: 12,
    overflow: 'hidden',
  },
  photoImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  addBtn: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: colors.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    backgroundColor: colors.green_4,
    height: 1,
    marginVertical: correctSize(12),
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
