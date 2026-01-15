import React, { useMemo, useRef } from 'react';
import { View, StyleSheet, FlatList, Text, Image, ScrollView } from 'react-native';
import { colors } from '../../utils/colors';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import HomeHeader from '../../components/home/HomeHeader';
import QuickActions from '../../components/home/QuickActions';
import JobCard, { Job } from '../../components/home/JobCard';
import { useSelector } from 'react-redux';
import { ROUTES } from '../../services/routes';
import { DUMMY_JOBS } from '../../utils/dummyData';
import CustomButton from '../../components/comman/CustomButton';
import { Fonts } from '../../assets/fonts';
import { font } from '../../utils/font';
import { images } from '../../assets/images';
import { correctSize } from '../../utils';
import { AnimatedWrapper } from '../../components/Animation';


const Home = () => {
    // SELECTORS
    const { userData } = useSelector((state: any) => state.user);
    // REFS
    const scrollRef = useRef<ScrollView>(null);

    const userImage = useMemo(() => {
        if (userData?.imageUrl) return userData.imageUrl;
        const headshot = userData?.media?.find((m: any) => m.type === 'HEADSHOT');
        return headshot ? `${ROUTES.MEDIA_URL}${headshot.url}` : null;
    }, [userData]);

    const handleSearch = (text: string) => {
        console.log('Search:', text);
    };

    const renderHeader = () => (
        <>
            <HomeHeader
                userName={userData?.name?.split(' ')[0] || 'User'}
                userImage={userImage}
                notificationCount={1}
                onSearch={handleSearch}
                onFilterPress={() => console.log('Filter Pressed')}
                onNotificationPress={() => console.log('Notification Pressed')}
                onProfilePress={() => console.log('Profile Pressed')}
            />
        </>
    );

    const renderListHeader = () => (
        <View style={styles.listHeader}>
            <Text style={styles.listHeaderText}>Recommended for You</Text>
            <Text style={styles.listHeaderSubText}>See All</Text>
        </View>
    );

    return (
        <ScreenWrapper >
            {renderHeader()}
            <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={styles.container}>
                <QuickActions />
                {/* MATCHING CARD - TO DO CHANGE IT TO PROPER COMOPONENT IN FUTURE */}
                <AnimatedWrapper style={styles.matchingCard}>
                    <Image resizeMode='contain' source={images.matchingCard} style={styles.matchingCardImage} />
                </AnimatedWrapper>
                <FlatList
                    data={DUMMY_JOBS}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item, index }) => (
                        <View style={styles.cardWrapper}>
                            <JobCard
                                item={item}
                                index={index}
                                onBookmark={() => console.log('Bookmark', item.id)}
                                onApply={() => console.log('Apply', item.id)}
                                onShare={() => console.log('Share', item.id)}
                            />
                        </View>
                    )}
                    ListHeaderComponent={() => renderListHeader()}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContent}
                    ListFooterComponent={() => (
                        <View style={{ paddingHorizontal: 20 }}>
                            <CustomButton
                                title={'Load More Jobs'}
                                backgroundColor={colors.white}
                                borderRadius={12}
                                borderWidth={1.5}
                                borderColor={colors.gray}
                                textTransform={'none'}
                                fontFamily={Fonts.Inter_Bold}
                                fontSize={16}
                                onPress={() => console.log('Load More Jobs')}

                            />
                        </View>
                    )}
                />
            </ScrollView>
        </ScreenWrapper >
    );
};

const styles = StyleSheet.create({
    listContent: {
        paddingBottom: 20,
    },
    cardWrapper: {
        paddingHorizontal: 20,
    },
    container: {
        flexGrow: 1,
    },
    listHeader: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    listHeaderText: {
        ...font(20, 700, 'InriaSerif'),
        color: colors.black
    },
    listHeaderSubText: {
        ...font(14, 600, 'Inter'),
        color: colors.gray_1
    },
    matchingCard: {
        // marginHorizontal: 20,
        marginTop: correctSize(6),
        backgroundColor: colors.lightBlue_5,
        paddingHorizontal: correctSize(12),
    },
    matchingCardImage: {
        // borderRadius: 12,
        width: '100%',
        // height: '100%',
    }
});

export default Home;
