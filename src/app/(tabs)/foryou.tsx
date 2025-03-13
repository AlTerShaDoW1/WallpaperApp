import { SplitView } from '@/src/components/SplitView';
import { ThemedSafeAreaView } from '@/src/components/ThemedSafeAreaView';
import { ThemedView } from '@/src/components/ThemedView';
import { Colors } from '@/src/constants/Colors';
import { useLibrary, useLiked, useWallpapers } from '@/src/hooks/useWallpaper';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Text, useColorScheme } from 'react-native';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Tab = createMaterialTopTabNavigator();

export default function ForYou() {
  const theme = useColorScheme() ?? 'light';

  return (
    <ThemedSafeAreaView style={styles.container}>
        <Tab.Navigator style={{
            flex: 1,
        }} screenOptions={{
            tabBarActiveTintColor: Colors[theme].tint,
            tabBarStyle: {
                backgroundColor: Colors[theme].background,
            }, 
            tabBarIndicatorStyle: {
                backgroundColor: Colors[theme].indicator,
                height: 5
            }
        }}>
            <Tab.Screen name="Library" component={LibraryScreen} />
            <Tab.Screen name="Liked" component={LikedScreen} />
            <Tab.Screen name="Suggested" component={SuggestedScreen} />
        </Tab.Navigator>
    </ThemedSafeAreaView>
  );
}

function LibraryScreen() {
    const walletpapers = useLibrary();

    return <ThemedView style={styles.container}>
        <SplitView wallpapers={walletpapers} />
    </ThemedView>
}

function LikedScreen() {
    const walletpapers = useLiked();

    return <ThemedView style={styles.container}>
        <SplitView wallpapers={walletpapers} />
    </ThemedView>
}

function SuggestedScreen() {
    const walletpapers =useWallpapers();

    return <ThemedView style={styles.container}>
        <SplitView wallpapers={walletpapers} />
    </ThemedView>
}
 
const styles = StyleSheet.create({
    container: {
        flex: 1
    }
})