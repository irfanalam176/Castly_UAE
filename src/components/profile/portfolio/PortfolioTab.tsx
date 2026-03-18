import { View } from 'react-native';
import React from 'react';
import AboutMeCard from './AboutMeCard';
import Gallery from './Gallery';
import MeasurementCard from './MeasurementCard';
import AvailabilityCard from './AvailabilityCard';
import SocialMediaCard from './SocialMediaCard';
import { SlideLeftFade } from '../../Animation';

const STAGGER = 150;

const PortfolioTab = () => {
  return (
    <View>

      {/* 1 — About Me */}
      <SlideLeftFade delay={STAGGER * 1}>
        <AboutMeCard />
      </SlideLeftFade>

      {/* 2 — Gallery */}
      <SlideLeftFade delay={STAGGER * 2}>
        <Gallery />
      </SlideLeftFade>

      {/* 3 — Measurements */}
      <SlideLeftFade delay={STAGGER * 3}>
        <MeasurementCard />
      </SlideLeftFade>

      {/* 4 — Availability */}
      <SlideLeftFade delay={STAGGER * 4}>
        <AvailabilityCard />
      </SlideLeftFade>

      {/* 5 — Social Media */}
      <SlideLeftFade delay={STAGGER * 5}>
        <SocialMediaCard />
      </SlideLeftFade>

    </View>
  );
};

export default PortfolioTab;