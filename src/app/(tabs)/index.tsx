import { View, Text, Button, Image, StyleSheet, FlatList } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Download } from '@/src/components/BottomSheet'
import ParallaxScrollView from '@/src/components/ParallexScrollView'
import { useWallpapers, Wallpaper } from '@/src/hooks/useWallpaper'
import ImageCard from '@/src/components/ImageCard'
import { ThemedView } from '@/src/components/ThemedView'

const Explore = () => {
  const [open, setOpen] = useState(false);
  const wallpaper=useWallpapers();
  const [selected,setSelected]=useState<null| Wallpaper>(null);
  return (
    <SafeAreaView style={{flex:1}}>
      <ParallaxScrollView 
        headerBackgroundColor={{ dark: "black", light: "white" }} 
        headerImage={
          <Image 
            source={{
              uri: "https://ideogram.ai/assets/progressive-image/balanced/response/BmNcbm8fSkan9wHAYLldaA"
            }}
            style={{flex:1}}
            resizeMode="cover"
          />
        }
      >
        
      <ThemedView style={styles.container}>  
        <ThemedView style={styles.innerContainer}>
          <FlatList
          data={wallpaper.filter((_,index)=>index%2==0)}
          renderItem={({item}) =><View style={styles.imageContainer}> <ImageCard onPress={()=>{
            setSelected(item)
          }} wallpaper={item}/></View> }
          keyExtractor={item => item.name}
        /></ThemedView>
          <ThemedView style={styles.innerContainer}>
              <FlatList
            data={wallpaper.filter((_,index)=>index%2==1)}
            renderItem={({item}) =><View style={styles.imageContainer}><ImageCard onPress={()=>{
              setSelected(item)
            }} wallpaper={item}/></View> }
            keyExtractor={item => item.name}
          /></ThemedView>
      </ThemedView>
      </ParallaxScrollView>

      {selected && <Download Wallpaper={selected} onClose={()=>setSelected(null)}/>}
    </SafeAreaView>
  )
}

const styles=StyleSheet.create({
  imageContainer:{
    paddingVertical:10
  },
  container: {
        flexDirection: "row",
        flex: 1
    },
    innerContainer: {
        flex: 1,
        padding: 10
    }
})

export default Explore;