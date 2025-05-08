
import { TabBar } from "@/Components/TabBar";
import { Tabs } from "expo-router"
import { Image } from 'react-native';
import React from 'react-native';

export default () => {
    return(
        <Tabs 
          tabBar={props=> <TabBar {...props}/>}
        >
            <Tabs.Screen name="Profile" 
            options={{
                title:'Profile',
                tabBarIcon: ({ focused }) => (
                    <Image
                      source={require('@/assets/images/user-icon.png')}
                      style={{
                        tintColor: focused ? '#007AFF' : 'gray',
                      }}
                      resizeMode="contain"
                    />)
            }}/>
            <Tabs.Screen name="Map"
            options={{
                title:'Map',
                tabBarIcon: ({ focused }) => (
                    <Image
                      source={require('@/assets/images/location-icon.png')}
                      style={{
                        tintColor: focused ? '#007AFF' : 'gray',
                      }}
                      resizeMode="contain"
                    />)
            }} />
            <Tabs.Screen name="MyDevices" 
            options={{
                title:'My Devices',
                tabBarIcon: ({ focused }) => (
                    <Image
                      source={require('@/assets/images/group-icon.png')}
                      style={{
                        tintColor: focused ? '#007AFF' : 'gray',
                      }}
                      resizeMode="contain"
                    />)
            }}/>

        </Tabs>
    );

}