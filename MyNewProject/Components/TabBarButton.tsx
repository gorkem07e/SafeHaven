import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

const TabBarButton = ({onPress, onLongPress, isFocused, routeName, color, label}) => {
  return (
    <Pressable
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.tabbarItem}
              >
                {icon[route.name]({
                    color: isFocused ? '#007AFF' : 'gray',
                })}
                <Text style={{ color: isFocused ? '#007AFF' : 'gray', }}>
                  {label}
                </Text>
              </Pressable>
  )
}

export default TabBarButton