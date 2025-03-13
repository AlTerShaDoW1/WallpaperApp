import { View, Text } from 'react-native'
import React from 'react'

const Greet = ({children}:any) => {
  return (
    <View>
      <Text>{children}</Text>
      
    </View>
  )
}

export default Greet