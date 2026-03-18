import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

import { colors } from '../../../utils/colors';
import { correctSize } from '../../../utils';
import ChevronDownIcon from '../../../assets/svg/common/ChevronDownIcon';
import { Fonts } from '../../../assets/fonts';
import Badge from '../../common/Badge';
import PlusIcon from '../../../assets/svg/common/PlusIcon';
import CrossIcon from '../../vectorIcons/CrossIcon';

const EditSpeciality = () => {
  /** ================= SPECIALTIES ================= */
  const [isEditSpeciality, setIsEditSpeciality] = useState(false);
  const [selectedSpeciality, setSelectedSpeciality] = useState(['Editorial']);
  const [availableSpeciality, setAvailableSpeciality] = useState([
    'Sportswear',
    'Runway',
  ]);

  const rotateSpeciality = useSharedValue(0);

  const specialityAnim = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotateSpeciality.value}deg` }],
  }));

  const toggleSpeciality = () => {
    setIsEditSpeciality(prev => !prev);
    rotateSpeciality.value = withTiming(
      isEditSpeciality ? 0 : 180,
      { duration: 200 }
    );
  };
 
  const addSpeciality = (item:any) => {
    setSelectedSpeciality(prev => [...prev, item]);
    setAvailableSpeciality(prev => prev.filter(i => i !== item));
  };

  const removeSpeciality = (item:any) => {
    setSelectedSpeciality(prev => prev.filter(i => i !== item));
    setAvailableSpeciality(prev => [...prev, item]);
  };

  /** ================= LANGUAGES ================= */
  const [isEditLang, setIsEditLang] = useState(false);
  const [selectedLang, setSelectedLang] = useState(['English']);
  const [availableLang, setAvailableLang] = useState([
    'Urdu',
    'English',
    'French',
  ]);

  const rotateLang = useSharedValue(0);

  const langAnim = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotateLang.value}deg` }],
  }));

  const toggleLang = () => {
    setIsEditLang(prev => !prev);
    rotateLang.value = withTiming(isEditLang ? 0 : 180, { duration: 200 });
  };

  const addLang = (item:any) => {
    setSelectedLang(prev => [...prev, item]);
    setAvailableLang(prev => prev.filter(i => i !== item));
  };

  const removeLang = (item:any) => {
    setSelectedLang(prev => prev.filter(i => i !== item));
    setAvailableLang(prev => [...prev, item]);
  };

  return (
    <View
      style={{
        backgroundColor: colors.lightBlue_5,
        borderRadius: 16,
      }}
    >
      {/* ================= SPECIALTIES ================= */}
      <View style={{ padding: correctSize(16) }}>
        {/* HEADER */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: correctSize(10),
          }}
        >
          <Text
            style={{
              fontSize: 13,
              fontFamily: Fonts.Inter_Bold,
              color: colors.darkgray_1,
            }}
          >
            Specialties
          </Text>

          <TouchableOpacity
            onPress={toggleSpeciality}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}
          >
            <Text
              style={{
                fontSize: 11,
                fontFamily: Fonts.Inter_Medium,
                color: colors.blue_5,
              }}
            >
              {isEditSpeciality ? 'Done' : 'Edit'}
            </Text>

            <Animated.View style={specialityAnim}>
              <ChevronDownIcon />
            </Animated.View>
          </TouchableOpacity>
        </View>

        {/* SELECTED */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {selectedSpeciality.map(item => (
            <Badge
              key={item}
              title={item}
              containerStyle={{ backgroundColor: colors.lightBlue_2 }}
              textStyle={{
                fontSize: 12,
                fontFamily: Fonts.Inter_SemiBold,
                color: colors.blue_5,
              }}
              rightIcon={
                isEditSpeciality ? (
                  <TouchableOpacity onPress={() => removeSpeciality(item)}>
                    <CrossIcon width={9} height={9} fillColor={colors.blue_5} />
                  </TouchableOpacity>
                ) : null
              }
            />
          ))}
        </View>

        {/* ADD */}
        {isEditSpeciality && (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 6,
              marginTop: correctSize(20),
            }}
          >
            {availableSpeciality.map(item => (
              <TouchableOpacity
                key={item}
                onPress={() => addSpeciality(item)}
              >
                <Badge
                  title={item}
                  containerStyle={{
                    backgroundColor: colors.white,
                    borderWidth: 0.7,
                    borderColor: colors.gray,
                  }}
                  textStyle={{
                    color: colors.gray_4,
                    fontSize: 11,
                    fontFamily: Fonts.Inter_Medium,
                  }}
                  leftIcon={
                    <PlusIcon width={9} height={9} color={colors.gray_4} />
                  }
                />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* ================= LANGUAGES ================= */}
      <View
        style={{
          borderTopWidth: 0.7,
          borderTopColor: colors.white_1,
          padding: correctSize(16),
        }}
      >
        {/* HEADER */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: correctSize(10),
          }}
        >
          <Text
            style={{
              fontSize: 13,
              fontFamily: Fonts.Inter_Bold,
              color: colors.darkgray_1,
            }}
          >
            Languages
          </Text>

          <TouchableOpacity
            onPress={toggleLang}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}
          >
            <Text
              style={{
                fontSize: 11,
                fontFamily: Fonts.Inter_Medium,
                color: colors.green_5,
              }}
            >
              {isEditLang ? 'Done' : 'Edit'}
            </Text>

            <Animated.View style={langAnim}>
              <ChevronDownIcon color={colors.green_5} />
            </Animated.View>
          </TouchableOpacity>
        </View>

        {/* SELECTED */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {selectedLang.map(item => (
            <Badge
              key={item}
              title={item}
              containerStyle={{ backgroundColor: colors.green_1 }}
              textStyle={{
                color: colors.green_5,
                fontSize: 12,
                fontFamily: Fonts.Inter_SemiBold,
              }}
              rightIcon={
                isEditLang ? (
                  <TouchableOpacity onPress={() => removeLang(item)}>
                    <CrossIcon width={9} height={9} fillColor={colors.green_5} />
                  </TouchableOpacity>
                ) : null
              }
            />
          ))}
        </View>

        {/* ADD */}
        {isEditLang && (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 6,
              marginTop: correctSize(20),
            }}
          >
            {availableLang.map(item => (
              <TouchableOpacity key={item} onPress={() => addLang(item)}>
                <Badge
                  title={item}
                  containerStyle={{
                    backgroundColor: colors.white,
                    borderWidth: 0.7,
                    borderColor: colors.gray,
                  }}
                  textStyle={{
                    color: colors.gray_4,
                    fontSize: 11,
                    fontFamily: Fonts.Inter_Medium,
                  }}
                  leftIcon={
                    <PlusIcon width={9} height={9} color={colors.gray_4} />
                  }
                />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </View>
  );
};

export default EditSpeciality;