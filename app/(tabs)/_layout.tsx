
import { TabBar } from "@/Components/TabBar";
import { Tabs } from "expo-router"
import { Image } from 'react-native';
import React from 'react-native';
import { useLanguage } from '@/i18n/LanguageContext';


export default function TabsLayout() {
  const { t } = useLanguage();

    return(
        <Tabs 
          tabBar={props=> <TabBar {...props}/>}
        >
            <Tabs.Screen name="Profile" 
            options={{
                title: t('tabs.profile'),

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
                     headerTitleAlign: 'center',
            }}/>
            <Tabs.Screen name="Map"
            options={{
                title: t('tabs.map'),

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
                     headerTitleAlign: 'center',
            }} />
            <Tabs.Screen name="MyDevices" 
            options={{
                title: t('tabs.devices'),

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
                     headerTitleAlign: 'center',
            }}/>

        </Tabs>
    );

}