import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import screenIds from '../../../navigation/screenIds'
import Applications from './Applications'
import ApplicationsDetail from './ApplicationsDetail'

const ApplicationStack = () => {
    const Stack = createNativeStackNavigator()
  return (
    <Stack.Navigator initialRouteName={screenIds.stack.Applications} screenOptions={{headerShown:false}}>
        <Stack.Screen name={screenIds.stack.Applications} component={Applications}/>
        <Stack.Screen name={screenIds.stack.ApplicationsDetail} component={ApplicationsDetail}/>
    </Stack.Navigator>
  )
}

export default ApplicationStack