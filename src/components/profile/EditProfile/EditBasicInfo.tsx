import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Fonts } from '../../../assets/fonts';
import { colors } from '../../../utils/colors';
import CustomInput from '../../common/CustomInput';
import { correctSize } from '../../../utils';
import AtTheRateIcon from '../../../assets/svg/Profile/AtTheRateIcon';
import { useGetCategoriesQuery } from '../../../services/signupApi';
import { Dropdown } from 'react-native-element-dropdown';
import AppText from '../../common/AppText';

type Props = {
  name: string;
  setName: (v: string) => void;
  handle: string;
  setHandle: (v: string) => void;
  bio: string;
  setBio: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  location: string;
  setLocation: (v: string) => void;
};

const PAGE_SIZE = 20;

const EditBasicInfo = ({
  name,
  setName,
  handle,
  setHandle,
  bio,
  setBio,
  category,
  setCategory,
  location,
  setLocation,
}: Props) => {
  const [page, setPage] = useState(1);
  const [allCategories, setAllCategories] = useState<
    { label: string; value: string }[]
  >([]);
  const [hasMore, setHasMore] = useState(true);

  const { data: categoriesData, isFetching } = useGetCategoriesQuery({
    page,
    pageSize: PAGE_SIZE,
  });

  // Accumulate pages into allCategories
  useEffect(() => {
    if (!categoriesData?.data) return;

    const newOptions = categoriesData.data.map((item: any) => ({
      label: item.categoryName,
      value: item.categoryName,
    }));

    setAllCategories(prev =>
      page === 1 ? newOptions : [...prev, ...newOptions],
    );

    // Check if more pages exist
    const { totalPages } = categoriesData.pagination;
    setHasMore(page < totalPages);
  }, [categoriesData]);

  const handleLoadMore = useCallback(() => {
    if (!isFetching && hasMore) {
      setPage(prev => prev + 1);
    }
  }, [isFetching, hasMore]);

  const MAX_BIO = 300;

  return (
    <View>
      <AppText style={styles.title}>Basic Info</AppText>
      <CustomInput
        label="Full Name"
        value={name}
        onChangeText={setName}
        inputContainerStyle={styles.input}
        inputStyle={styles.inputText}
        labelStyle={styles.inputLabel}
        placeholder="Sarah Al-Mansouri"
        placeholderTextColor={colors.gray_7}
      />
      <CustomInput
        label="Handle"
        value={handle}
        onChangeText={setHandle}
        inputContainerStyle={styles.input}
        inputStyle={styles.inputText}
        labelStyle={styles.inputLabel}
        leftSvgIcon={<AtTheRateIcon />}
        placeholder="@sarah.model"
        placeholderTextColor={colors.gray_7}
      />
      <CustomInput
        label="Bio"
        value={bio}
        onChangeText={setBio}
        inputContainerStyle={[styles.input, styles.textAreaContainer]}
        inputStyle={styles.textArea}
        labelStyle={styles.inputLabel}
        multiline
        placeholder="Tell brands about yourself…"
        placeholderTextColor={colors.gray_7}
        maxLength={MAX_BIO}
      />
      <AppText style={styles.countText}>
        {bio.length}/{MAX_BIO}
      </AppText>

      <View style={styles.groupInputs}>
        <View style={styles.groupInput}>
          <AppText style={styles.inputLabel}>CATEGORY</AppText>
          <Dropdown
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer}
            itemTextStyle={styles.dropdownItemText}
            selectedTextStyle={styles.dropdownSelectedText}
            placeholderStyle={styles.dropdownPlaceholder}
            activeColor={colors.lightBlue_5}
            data={allCategories}
            labelField="label"
            valueField="label"
            placeholder="Fashion Model"
            search
            searchPlaceholder="Search categories..."
            searchPlaceholderTextColor={colors.gray_1}
            value={category}
            onChange={item => setCategory(item.label)}
            dropdownPosition='auto'
            flatListProps={{
              onEndReached: handleLoadMore,
              onEndReachedThreshold: 0.5,
              ListFooterComponent: isFetching
                ? () => (
                    <ActivityIndicator
                      size="small"
                      color={colors.primary}
                      style={{ paddingVertical: 8 }}
                    />
                  )
                : null,
            }}
          />
        </View>

        <View style={styles.groupInput}>
          <CustomInput
            label="Location"
            value={location}
            onChangeText={setLocation}
            inputContainerStyle={styles.input}
            inputStyle={styles.inputText}
            labelStyle={styles.inputLabel}
            placeholder="Dubai, UAE"
            placeholderTextColor={colors.gray_7}
          />
        </View>
      </View>
    </View>
  );
};

export default EditBasicInfo;

const styles = StyleSheet.create({
  countText: {
    color: colors.gray_3,
    fontSize: 11,
    fontFamily: Fonts.Inter_Medium,
    textAlign: 'right',
    marginBottom: correctSize(13),
    marginTop: correctSize(5),
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.Inter_Bold,
    color: colors.darkgray_1,
    marginBottom: correctSize(13),
  },
  input: {
    backgroundColor: colors.lightBlue_5,
    // height: correctSize(41),
    paddingLeft: correctSize(12),
    marginBottom: correctSize(13),
  },
  inputText: {
    color: colors.darkgray_1,
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
  },
  inputLabel: {
    fontSize: 10,
    fontFamily: Fonts.Inter_SemiBold,
    textTransform: 'uppercase',
    color: colors.gray_3,
    marginBottom: correctSize(5),
  },
  textAreaContainer: {
    height: correctSize(80),
    marginBottom: 0,
  },
  textArea: {
    paddingVertical: correctSize(10),
    height: correctSize(80),
    textAlignVertical: 'top',
    color: colors.darkgray_1,
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
  },
  groupInputs: {
    flexDirection: 'row',
    gap: correctSize(10),
  },
  groupInput: {
    flex: 1,
  },
  dropdown: {
    backgroundColor: colors.lightBlue_5,
    height: correctSize(41),
    paddingHorizontal: correctSize(12),
    borderRadius: 8,
    marginBottom: correctSize(13),
  },
  dropdownContainer: {
    borderRadius: 8,
    borderWidth: 0,
    elevation: 4,
    shadowColor: colors.black,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    marginTop:correctSize(-20)
  },
  dropdownSelectedText: {
    color: colors.darkgray_1,
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
  },
  dropdownPlaceholder: {
    color: colors.gray_7,
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
  },
  dropdownItemText: {
    color: colors.darkgray_1,
    fontSize: 13,
    fontFamily: Fonts.Inter_Regular,
  },
});
