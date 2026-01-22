import { View, Text, FlatList } from 'react-native';
import React from 'react';
import { applicationsList } from '../../../utils/array';
import ApplicationCard from '../../../components/applications/ApplicationCard';
import { useNavigation } from '@react-navigation/native';
import screenIds from '../../../navigation/screenIds';

const Shortlisted = () => {
  const navigation = useNavigation();
  return (
    <FlatList
      data={applicationsList}
      renderItem={({ item }) => (
        <ApplicationCard
          item={item}
          onPress={() => {
            navigation.navigate(screenIds.stack.ApplicationStatus);
          }}
        />
      )}
      keyExtractor={item => item.id.toString()}
    />
  );
};

export default Shortlisted;
