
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
                    />),

                    headerTintColor: '#f4F5FC',
                    headerTitleStyle: {
                      fontSize: 20,
                      fontWeight: '600',
                    },
                    headerStyle: {
                      backgroundColor: '#8EBBFF',
                      borderBottomWidth: 1,
                      borderBottomColor: 'transparent',
                    },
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
                    />),

                    headerTintColor: '#f4F5FC',
                    headerTitleStyle: {
                      fontSize: 20,
                      fontWeight: '600',
                    },
                    headerStyle: {
                      backgroundColor: '#8EBBFF',
                      borderBottomWidth: 1,
                      borderBottomColor: 'transparent',
                    },
            }} />
            <Tabs.Screen name="MyDevices" 
            options={{
                title:'Devices',
                tabBarIcon: ({ focused }) => (
                    <Image
                      source={require('@/assets/images/group-icon.png')}
                      style={{
                        tintColor: focused ? '#007AFF' : 'gray',
                      }}
                      resizeMode="contain"
                    />),

                    headerTintColor: '#f4F5FC',
                    headerTitleStyle: {
                      fontSize: 20,
                      fontWeight: '600',
                    },
                    headerStyle: {
                      backgroundColor: '#8EBBFF',
                      borderBottomWidth: 1,
                      borderBottomColor: 'transparent',
                    },
            }}/>

        </Tabs>
    );

}