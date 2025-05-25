import { View, Text, Pressable, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { icon } from '@/constants/icon'
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withSpring, } from 'react-native-reanimated'


const TabBarButton = ({onPress, onLongPress, isFocused, routeName, color, label}:{onPress:() => void , onLongPress:() => void, isFocused:boolean, routeName:keyof typeof icon , color:String, label:String}) => {

  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(typeof isFocused === 'boolean' ? (isFocused ? 1:0) : isFocused, {duration: 350})
  } , [scale, isFocused])

  const animatedIconStyle = useAnimatedStyle(() => {
    const scaleValue = interpolate(scale.value, [0,1], [1, 1.3])

    const top = interpolate(scale.value, [0,1], [0,9])

    return{
      transform: [{
        scale: scaleValue
      }],
      top
    }
    
  })

  const animatedTextStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scale.value, [0,1] , [1,0]);
    return{
      opacity
    }
  })

  return (
    <Pressable
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.tabbarItem}
              >
                {/* <Animated.View style={animatedIconStyle}>
                  {icon[routeName]({
                      color: isFocused ? '#FBFFF4' : 'gray', 
                  })}
                </Animated.View> */}
                
                <Animated.Text style={[{ color: isFocused ? '#007AFF' : 'gray', }, animatedTextStyle]}>
                  {label}
                </Animated.Text>
              </Pressable>
  )
}

export default TabBarButton

const styles = StyleSheet.create({
  tabbarItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  }
})