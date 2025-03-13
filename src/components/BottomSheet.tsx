import React, { useCallback, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, Image, Button, Pressable } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Wallpaper } from '../hooks/useWallpaper';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColorScheme } from '../hooks/useColorScheme.web';
import { Colors } from '../constants/Colors';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
export const Download = ({onClose,Wallpaper}:{onClose:()=> void;
  Wallpaper:Wallpaper;

}) => {
  // ref
  const bottomSheetRef = useRef<BottomSheet>(null);
  const theme = useColorScheme() ?? 'light';

  // callbacks
  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  // renders
  return (
    // <GestureHandlerRootView style={styles.container}>
      <BottomSheet style={{flex:1}} snapPoints={["95%"]}
      onClose={onClose}
        ref={bottomSheetRef}
        onChange={handleSheetChanges} enablePanDownToClose={true}
        handleIndicatorStyle={{display:"none"}}
        handleStyle={{display:"none"}}
      >
        <BottomSheetView style={styles.contentContainer}>
          <Image 
            source={{uri:Wallpaper.url}}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.textContainer}><Text style={styles.text}>{Wallpaper.name}</Text></View>
          <View style={styles.topbar}>
          <Ionicons
              onPress={onClose}
              name={'close'}
              size={24}
              color={theme === 'light' ? Colors.light.icon : Colors.dark.icon}
          />
          <View style={styles.topbarright}>
          <Ionicons
              name={'share'}
              size={24}
              color={theme === 'light' ? Colors.light.icon : Colors.dark.icon}
              style={{paddingRight:10}}
          />
          <Ionicons
              name={'heart'}
              size={24}
              color={theme === 'light' ? Colors.light.icon : Colors.dark.icon}
          />
          </View>
          </View>
          <DownloadButton url={Wallpaper.url}/>
        </BottomSheetView>
      </BottomSheet>
    // </GestureHandlerRootView>
  );
};
function DownloadButton({ url }: { url: string }) {
  const theme = useColorScheme() ?? 'light';
  return <Pressable onPress={async () => {
    let date = new Date().getTime();
    let fileUri = FileSystem.documentDirectory + `${date}.jpg`;
    
    try {
        await FileSystem.downloadAsync(url, fileUri)
        const response = await MediaLibrary.requestPermissionsAsync(true)
        if (response.granted) {
          MediaLibrary.createAssetAsync(fileUri)
          alert("Image saved")
        } else {
          console.error("permission not granted")
        }
    } catch (err) {
        console.log("FS Err: ", err)
    }
  }} style={{
    backgroundColor: "black",
    padding: 10,
    marginHorizontal: 40,
    marginVertical: 20,
    justifyContent: "center",
    flexDirection: "row",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme === 'light' ? Colors.light.text : Colors.dark.icon,
  }}>
    <Ionicons
      name={'download'}
      size={24}
      color={theme === 'light' ? Colors.light.icon : Colors.dark.icon}
      style={{paddingRight: 4}}
    />
    <Text style={{
      fontSize: 20,
      color: "white",
      fontWeight: "600",
    }}>Download</Text>
  </Pressable>
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'grey',
  },
  contentContainer: {
    flex: 1,
    
  },
  image:{
    height:"70%",
    borderRadius:15
  },
  topbar: {
    position: "absolute",
    padding: 10,
    display: "flex",
    justifyContent: "space-between",
    flexDirection: "row",
    width: "100%"
  },
  topbarright:{
    display:"flex",
    flexDirection:"row",
    justifyContent:"space-between"
  },
  textContainer: {
    width: "100%"
  },
  text: {
    paddingTop: 20,
    textAlign: "center",
    fontSize: 30,
    fontWeight: "600"
  }
});

