import AppText from '@/components/customs/app-text';
import TodoListing from '@/components/customs/todo/todo-listing';
import React from 'react';
import { View } from 'react-native';

const Index = () => {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <AppText style={{ fontSize : 20 }}>{"ចំនួនការងារសរុប"}</AppText>
        <AppText style={{ fontSize : 20 }}>{"10"}</AppText>
      </View>

      <TodoListing />
    </View>
  )
}

export default Index
