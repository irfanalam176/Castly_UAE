import { View, Text, FlatList, StyleSheet } from 'react-native';
import React from 'react';
import ApplicationCard from '../../../components/applications/ApplicationCard';
import { applicationsList } from '../../../utils/array';


const Pending = () => {
  return (
    <FlatList
      data={applicationsList}
      renderItem={({ item }) => <ApplicationCard item={item} />}
      keyExtractor={item => item.id.toString()}
    />
  );
};

export default Pending;
