import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../utils/colors';
import CustomButton from '../../components/button/CustomButton';
import { useDispatch, useSelector } from 'react-redux';
import { Fonts } from '../../assets/fonts';
import { logout } from '../../redux/reducers/userSlice';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import NavBar from '../../components/profile/NavBar';
import UserInfoCard from '../../components/profile/UserInfoCard';
import SkillsCard from '../../components/profile/SkillsCard';
import ProfileOption from '../../components/profile/ProfileOption';
import { ROUTES } from '../../services/routes';
import { correctSize } from '../../utils';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserProfile = () => {
    const dispatch = useDispatch();
    const { userData } = useSelector((state: any) => state.user);

    const userImage = useMemo(() => {
        if (userData?.imageUrl) return userData.imageUrl;
        const headshot = userData?.media?.find((m: any) => m.type === 'HEADSHOT');
        return headshot ? `${ROUTES.MEDIA_URL}${headshot.url}` : null;
    }, [userData]);

    const handleLogin = async () => {
        dispatch(logout())
        await AsyncStorage.setItem('isAuth', '');
    }

    return (
        <ScreenWrapper>
            <View style={{ flex: 1, backgroundColor: colors.lightBlue_5 }} >
                <NavBar
                    title="Profile"
                    hideLeftIcon={true}
                    showRightIcon={false}
                    rightIconName="settings-sharp"
                    rightIconFamily="Ionicons"
                    rightIconColor={colors.black}
                    rightButtonColor={colors.gray_5}
                    onRightPress={() => console.log('Settings Pressed')}
                />

                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    <UserInfoCard
                        name={userData?.name || 'User Name'}
                        role={userData?.role || 'Talent'} // default role
                        rating={4.8} // Dummy data as rating isn't in User interface yet
                        reviews={24} // Dummy data
                        image={userImage}
                        onEditPress={() => console.log('Edit Profile Pressed')}
                    />

                    <View style={{ marginTop: correctSize(16) }}>
                        <SkillsCard
                            skills={userData?.skills || []}
                            onEditPress={() => console.log('Edit Skills Pressed')}
                        />
                    </View>

                    <View style={styles.optionsContainer}>
                        <ProfileOption
                            index={1}
                            title="Notifications"
                            subtitle="Manage your alerts"
                            iconName="notifications"
                            iconFamily="Ionicons"
                            onPress={() => console.log('Notifications Pressed')}
                        />
                        <ProfileOption
                            index={2}
                            title="Privacy & Security"
                            subtitle="Account protection"
                            iconName="lock-closed"
                            iconFamily="Ionicons"
                            onPress={() => console.log('Privacy Pressed')}
                        />
                        <ProfileOption
                            index={3}
                            title="Help & Support"
                            subtitle="Get assistance"
                            iconName="help-circle"
                            iconFamily="Ionicons"
                            onPress={() => console.log('Help Pressed')}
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

const styles = StyleSheet.create({
    content: {
        flex: 1,
        marginTop: correctSize(12),
        paddingHorizontal: correctSize(20),
    },
    optionsContainer: {
        marginTop: correctSize(16),
        gap: correctSize(4),
    },
    logoutContainer: {
        marginTop: correctSize(20),
        marginBottom: correctSize(40),
    }
});

export default UserProfile;
