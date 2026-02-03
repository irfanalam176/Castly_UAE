import { View, Text, FlatList } from 'react-native';
import React from 'react';
import { applicationsList } from '../../../utils/array';
import ApplicationCard from '../../../components/applications/ApplicationCard';
import { useNavigation } from '@react-navigation/native';
import screenIds from '../../../navigation/screenIds';
import { AnimatedWrapper } from '../../../components/Animation';

const Shortlisted = () => {
  const navigation = useNavigation<any>();
  return (
    <FlatList
      data={applicationsList}
      renderItem={({ item }) => (
       <AnimatedWrapper>
         <ApplicationCard
          item={item}
          onPress={() => {
            navigation.navigate(screenIds.stack.ApplicationStatus);
          }}
        />
       </AnimatedWrapper>
      )}
      keyExtractor={item => item.id.toString()}
    />
  );
};

export default Shortlisted;
