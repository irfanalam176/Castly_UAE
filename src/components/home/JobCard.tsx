import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, Text } from 'react-native';
import { MotiView } from 'moti';
import Icons from '../vectorIcons/Icons';
import { colors } from '../../utils/colors';
import { Fonts } from '../../assets/fonts';
import { AnimatedWrapper } from '../Animation';
import CustomButton from '../comman/CustomButton';
import { font } from '../../utils/font';
import { correctSize } from '../../utils';
import { formatDateRange } from '../../utils/formatDateRange';

export interface Job {
  id: string | number;
  title: string;
  company: string;
  logo?: string; // URL or null
  logoInitial?: string;
  logoColor?: string;
  rating: number;
  reviews: number;
  matchScore?: number;
  isVerified?: boolean;
  tag?: 'Urgent' | 'Premium';
  location: string;
  date: string;
  price: string;
  priceUnit: string;
}

interface JobCardProps {
  item: Job;
  index?: number;
  onPress?: () => void;
  onApply?: () => void;
  onShare?: () => void;
  onBookmark?: () => void;
}

const JobCard = ({
  item,
  index = 0,
  onPress,
  onApply,
  onShare,
  onBookmark,
}: any) => {
  const [isBookmarked, setIsBookmarked] = React.useState(false);

  return (
    <AnimatedWrapper style={styles.container}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
        {/* Header: Logo, Title, Bookmark */}
        <View style={styles.header}>
          <View
            style={[
              styles.logoContainer,
              { backgroundColor: item.logoColor || colors.darkgray_1 },
            ]}
          >
            {item.logo ? (
              <Image source={{ uri: item.logo }} style={styles.logo} />
            ) : (
              <Text style={styles.logoInitial}>{item.user.companyName[0]}</Text>
            )}
          </View>

          <View style={styles.titleContainer}>
            <Text style={styles.jobTitle} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.companyName}>{item.user.companyName}</Text>
            <View style={styles.ratingRow}>
              <Icons
                family="FontAwesome"
                name="star"
                size={12}
                color={colors.yellow}
              />
              <Text style={styles.ratingText}> {item.rating || 5}</Text>
              <Text style={styles.reviewsText}> ({item.reviews || 0} reviews)</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => {
              onBookmark && onBookmark();
              setIsBookmarked(!isBookmarked);
            }}
            style={[
              styles.bookmarkButton,
              {
                backgroundColor: isBookmarked
                  ? colors.lightBlue_2
                  : colors.lightBlue_5,
              },
            ]}
          >
            <Icons
              family="Ionicons"
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={16}
              color={colors.gray_1}
            />
          </TouchableOpacity>
        </View>

        {/* Tags Row */}
        <View style={styles.tagsRow}>
          {/* {item.matchScore && ( */}
          <View style={[styles.tag, { backgroundColor: colors.lightBlue_3 }]}>
            <Text style={styles.matchScoreText}>
              {item.matchScore || '100'}% Match
            </Text>
          </View>
          {/* )} */}
          {/* {item.isVerified && ( */}
          <View style={[styles.tag, { backgroundColor: colors.lightGreen_1 }]}>
            <Icons
              family="MaterialIcons"
              name="verified"
              size={14}
              color={colors.green}
            />
            <Text style={styles.verifiedText}> Verified</Text>
          </View>
          {/* )} */}
          {item.tag && (
            <View
              style={[
                styles.tag,
                {
                  backgroundColor:
                    item.tag === 'Premium'
                      ? colors.lightBlue_9
                      : colors.light_orange,
                },
              ]}
            >
              <Icons
                family={
                  item.tag === 'Premium'
                    ? 'MaterialCommunityIcons'
                    : 'MaterialIcons'
                }
                name={item.tag === 'Premium' ? 'trophy' : 'access-time'}
                size={14}
                color={item.tag === 'Premium' ? colors.blue_6 : colors.red_2}
              />
              <Text
                style={
                  item.tag === 'Premium'
                    ? styles.premiumTagText
                    : styles.urgentTagText
                }
              >
                {' '}
                {item.tag}
              </Text>
            </View>
          )}
        </View>

        {/* Info Rows */}
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Icons
              family="Ionicons"
              name="location-sharp"
              size={16}
              color={colors.gray_1}
            />
            <Text style={styles.infoText}>
              {' '}
              {item.specifyLocation || 'N/A'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Icons
              family="MaterialCommunityIcons"
              name="calendar-month"
              size={16}
              color={colors.gray_1}
            />
            <Text style={styles.infoText}>
              {formatDateRange(item.startDate, item.endDate)}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Icons
              family="FontAwesome6"
              name="coins"
              size={14}
              color={colors.gray_1}
            />
            
            {item.roles?.map((role: any) => {
              const roleBudgets = role.budgets?.filter(
                (budget: any) => budget.roleId === role.id,
              );

              return roleBudgets?.length ? (
                roleBudgets.map((budget: any) => (
                  <Text key={budget.id} style={styles.priceText}>
                    {` ${budget.currency} ${budget.budgetPerMember}/day`}
                  </Text>
                ))
              ) : (
                <Text key={role.id} style={styles.priceText}>
                  {' N/A/day'}
                </Text>
              );
            })}

          </View>
        </View>

        {/* Footer Buttons */}
        <View style={styles.footer}>
          <View style={styles.applyButton}>
            <CustomButton
              title="Apply Now"
              onPress={onApply}
              backgroundColor={colors.primary}
              borderRadius={12}
              textTransform={'none'}
              fontFamily={Fonts.Inter_Bold}
              fontSize={16}
              // width={'80%'}
              addWidth={false}
              height={correctSize(44)}
              marginRight={correctSize(8)}
            />
          </View>

          <TouchableOpacity style={styles.shareButton} onPress={onShare}>
            <Icons
              family="Ionicons"
              name="share-social"
              size={20}
              color={colors.black}
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </AnimatedWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 26,
    padding: correctSize(16),
    marginBottom: correctSize(16),
    borderColor: colors.gray_2,
    shadowColor: colors.darkBrown,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    marginBottom: correctSize(16),
  },
  logoContainer: {
    width: correctSize(48),
    height: correctSize(48),
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: correctSize(12),
  },
  logo: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    resizeMode: 'cover',
  },
  logoInitial: {
    ...font(18, 700),
    color: colors.white,
    textAlign: 'center',
  },
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  jobTitle: {
    fontFamily: Fonts.InriaSerif_Bold,
    fontSize: 18,
    color: colors.black,
  },
  companyName: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.gray_1,
    marginTop: correctSize(5),
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: correctSize(4),
  },
  ratingText: {
    fontFamily: Fonts.Inter_Bold,
    fontSize: 12,
    color: colors.black,
  },
  reviewsText: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 12,
    color: colors.gray_3,
  },
  bookmarkButton: {
    width: correctSize(36),
    height: correctSize(36),
    borderRadius: 50,
    // padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: correctSize(16),
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: correctSize(8),
    paddingVertical: correctSize(4),
    borderRadius: 8,
  },
  matchScoreText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 12,
    color: '#4F46E5',
  },
  verifiedText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 12,
    color: '#16A34A',
  },
  premiumTagText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 12,
    color: '#0284C7',
  },
  urgentTagText: {
    fontFamily: Fonts.Inter_SemiBold,
    fontSize: 12,
    color: '#C2410C',
  },
  infoContainer: {
    gap: correctSize(12),
    marginBottom: correctSize(20),
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap:14
  },
  infoText: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.gray_1,
  },
  priceText: {
    fontFamily: Fonts.Inter_Bold,
    fontSize: 16,
    color: colors.black,
  },
  priceUnitText: {
    fontFamily: Fonts.Inter_Regular,
    fontSize: 14,
    color: colors.gray_1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  applyButton: {
    flex: 1,
  },
  shareButton: {
    width: correctSize(44),
    height: correctSize(44),
    borderRadius: 12,
    backgroundColor: colors.gray_5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default JobCard;
