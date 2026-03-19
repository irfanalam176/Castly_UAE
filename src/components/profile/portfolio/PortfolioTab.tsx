import { View } from 'react-native';
import React, { useRef } from 'react';
import AboutMeCard from './AboutMeCard';
import Gallery from './Gallery';
import MeasurementCard from './MeasurementCard';
import AvailabilityCard from './AvailabilityCard';
import SocialMediaCard from './SocialMediaCard';
import { SlideLeftFade } from '../../Animation';
import { ActionSheetRef } from 'react-native-actions-sheet';
import EditActionSheet from '../EditProfile/EditActionSheet';

const STAGGER = 150;

const PortfolioTab = () => {
  const sheetRef = useRef<ActionSheetRef>(null)

  function handleEdit(){
    sheetRef.current?.show()
  }

  return (
    <View>
<EditActionSheet actionSheetRef={sheetRef} />
      {/* 1 — About Me */}
      <SlideLeftFade delay={STAGGER * 1}>
        <AboutMeCard onPress={handleEdit}/>
      </SlideLeftFade>

      {/* 2 — Gallery */}
      <SlideLeftFade delay={STAGGER * 2}>
        <Gallery />
      </SlideLeftFade>

      {/* 3 — Measurements */}
      <SlideLeftFade delay={STAGGER * 3}>
        <MeasurementCard onPress={handleEdit}/>
      </SlideLeftFade>

      {/* 4 — Availability */}
      <SlideLeftFade delay={STAGGER * 4}>
        <AvailabilityCard />
      </SlideLeftFade>

      {/* 5 — Social Media */}
      <SlideLeftFade delay={STAGGER * 5}>
        <SocialMediaCard onPress={handleEdit}/>
      </SlideLeftFade>

    </View>
  );
};

export default PortfolioTab;