// import { Link, Slot } from "expo-router";
// import { Text, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// export default function Layout(){
//     return <SafeAreaView>
//         <View style={{height:"95%"}}>
//         <Slot/> 
//         </View>
        
//         <View style={{flexDirection:"row",justifyContent:"space-evenly"}}>
//         <Link href={"/"}>
//             <Text> Home</Text>
//         </Link>

//         <Link href={"/explore"}>
//             <Text> Explore</Text>
//         </Link>

//         <Link href={"/account"}>
//             <Text> Account</Text>
//         </Link>
//         </View>
//     </SafeAreaView>

// }

import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'blue',headerShown:false }}>
      
      <Tabs.Screen
        name="foryou"
        options={{
          title: 'For You',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="cog" color={color} />,
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Accounts',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="cog" color={color} />,
        }}
      />
    </Tabs>
  );
}
