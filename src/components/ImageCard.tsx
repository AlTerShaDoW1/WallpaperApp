import { View, Text, StyleSheet, Image, useColorScheme, Pressable } from 'react-native'
import React from 'react'
import { Wallpaper } from '../hooks/useWallpaper'
import { ThemedText } from './ThemedText'
import Ionicons from "@expo/vector-icons/Ionicons";
import { Colors } from '../constants/Colors';

const ImageCard = ({wallpaper,onPress}:{
    wallpaper:Wallpaper,
    onPress:()=>void
}) => {
  const theme = useColorScheme() ?? 'light';
  return ( <Pressable onPress={onPress}>
    <View>
      <Image source={{uri:wallpaper.url}} style={style.image}/>
      <View style={style.labelContainer}>
        <ThemedText style={style.label}>{wallpaper.name}</ThemedText>
        <View style={style.iconContainer}>
        <Ionicons
            name={'heart'}
            size={18}
            color={theme === 'light' ? Colors.light.icon : Colors.dark.icon}
        />
        </View>
      </View>
    </View>
    </Pressable>
  )
}
const style=StyleSheet.create({
  iconContainer: {
    display: "flex",
    justifyContent: "center"
},
    image:{
        flex:1,
        height:350,
        borderRadius:10,
        paddingBottom:10
    },
    title: {
      fontSize: 18,
      fontWeight: '600',
      letterSpacing: 0.5,
      lineHeight: 24,
      textAlign: 'center',        // Centers the text content
    },
    label:{
      color:"white"
    },
    labelContainer:{
      position: "absolute",
        bottom: 0,
        width: "100%",
        backgroundColor: "rgba(0, 0 , 0, 0.5)",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 5,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    }
})
export default ImageCard