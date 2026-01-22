import { View, Text, FlatList, StyleSheet } from 'react-native';
import React from 'react';
import ApplicationCard from '../../../components/applications/ApplicationCard';
import { applicationsList } from '../../../utils/array';
import { useNavigation } from '@react-navigation/native';
import screenIds from '../../../navigation/screenIds';


const Pending = () => {

  const navigation = useNavigation()

  return (
    <FlatList
      data={applicationsList}
      renderItem={({ item }) => <ApplicationCard item={item} onPress={()=>{navigation.navigate(screenIds.stack.ApplicationsDetail)}}/>}
      keyExtractor={item => item.id.toString()}
    />
  );
};

export default Pending;
