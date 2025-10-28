import React from 'react'
import { Pressable, Text } from 'react-native'
import { colors, globalStyles } from '../../config/theme/app-theme'

interface CalculatorButtonProps {
  label : string
  color? : string
  doubliSize? : boolean
  blackText? : boolean
  onPress : () => void
}

export const CalculatorButton = ({ label, color=colors.darkGray, doubliSize=false, blackText=false, onPress } : CalculatorButtonProps) => {
  return (
    <Pressable 
        style={({ pressed }) => ({
            ...globalStyles.button,
            backgroundColor: color,
            opacity: (pressed) ? 0.8 : 1,
            width: (doubliSize) ? 180 : 80
        })}
        onPress={() => onPress()}
    >
        <Text
            style={{
                ...globalStyles.buttonText,
                color: (blackText) ? 'black' : 'white'
            }}
        >{label}</Text>
    </Pressable>
  )
}
