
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

                    headerTintColor: '#f4F5FC',
                    headerTitleStyle: {
                      fontSize: 20,
                      fontWeight: '600',
                    },
                    headerStyle: {
                      backgroundColor: '#9e363a',
                      borderBottomWidth: 1,
                      borderBottomColor: 'transparent',
                    },
                    headerTitleAlign: 'center', // 👈 this aligns the title to center on Android
            }}/>
            <Tabs.Screen name="Map"
            options={{
                title:'Map',

                    headerTintColor: '#f4F5FC',
                    headerTitleStyle: {
                      fontSize: 20,
                      fontWeight: '600',
                    },
                    headerStyle: {
                      backgroundColor: '#9e363a',
                      borderBottomWidth: 1,
                      borderBottomColor: 'transparent',
                    },
                    headerTitleAlign: 'center', // 👈 this aligns the title to center on Android
            }} />
            <Tabs.Screen name="MyDevices" 
            options={{
                title:'Devices',

                    headerTintColor: '#f4F5FC',
                    headerTitleStyle: {
                      fontSize: 20,
                      fontWeight: '600',
                    },
                    headerStyle: {
                      backgroundColor: '#9e363a',
                      borderBottomWidth: 1,
                      borderBottomColor: 'transparent',
                    },
                    headerTitleAlign: 'center', // 👈 this aligns the title to center on Android
            }}/>

        </Tabs>
    );

}