import React, { FC } from 'react'
import { Image, ImageSourcePropType, Text, View } from 'react-native'
import { ICON_MAP } from '../utils/generate'
import { scaleStyle } from '../utils/transform'


// ==================== 元素类型定义 ====================

export type ElementType = 
  | 'small-icon'
  | 'text-with-icon'
  | 'bordered-text'
  | 'large-small-text'
  | 'button'

export interface BaseElement {
  id: string
  type: ElementType
  column: 'left' | 'right'  // 所属列
}

// 1. 小图标
export interface SmallIconElement extends BaseElement {
  type: 'small-icon'
  iconSource: string | ImageSourcePropType
  size?: number  // 默认24
}

// 2. 文字+图标
export interface TextWithIconElement extends BaseElement {
  type: 'text-with-icon'
  text: string
  iconSource: string | ImageSourcePropType
  iconSize?: number  // 默认20
  fontSize?: number  // 默认14
}

// 3. 带边框文字
export interface BorderedTextElement extends BaseElement {
  type: 'bordered-text'
  text: string
  fontSize?: number  // 默认14
  padding?: number   // 默认10
  borderWidth?: number  // 默认2
  borderColor?: string
  backgroundColor?: string
}

// 4. 大字体+小字体
export interface LargeSmallTextElement extends BaseElement {
  type: 'large-small-text'
  largeText: string
  smallText: string
  largeFontSize?: number  // 默认18
  smallFontSize?: number  // 默认12
  largeWeight?: 'normal' | 'bold'  // 默认bold
  smallWeight?: 'normal' | 'bold'  // 默认normal
}

// 5. 按钮 (仅右列)
export interface ButtonElement extends BaseElement {
  type: 'button'
  column: 'right'  // 强制右列
  text: string
  // width?: number  // 不设置width，用padding约束
  height?: number  // 默认40,双行可以80-100
  isDoubleHeight?: boolean  // 是否占2行高度
  backgroundColor?: string
  textColor?: string
  padding?: number // 默认12
}

export type LayoutElement = 
  | SmallIconElement
  | TextWithIconElement
  | BorderedTextElement
  | LargeSmallTextElement
  | ButtonElement

// ==================== 元素组件 ====================

// 1. 小图标组件
export const SmallIcon: FC<SmallIconElement> = ({ iconSource, size = 24 }) => {
  const source = typeof iconSource === 'string' ? (ICON_MAP[iconSource] || ICON_MAP['icon1']) : iconSource
  return (
    <View style={scaleStyle({
      width: size,
      height: size,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: size / 2,
    })}>
      <Image
        source={source}
        style={scaleStyle({ width: size, height: size })}
      />
    </View>
  )
}

// 2. 文字+图标组件
export const TextWithIcon: FC<TextWithIconElement> = ({ 
  text, 
  iconSource, 
  iconSize = 20,
  fontSize = 14 
}) => {
  const source = typeof iconSource === 'string' ? (ICON_MAP[iconSource] || ICON_MAP['icon1']) : iconSource
  return (
    <View style={scaleStyle({
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'nowrap',
    })}>
      <View style={scaleStyle({
        width: iconSize,
        height: iconSize,
        borderRadius: iconSize / 2,
      })}>
        <Image
          source={source}
          style={scaleStyle({ width: iconSize, height: iconSize })}
        />
      </View>
      <Text style={scaleStyle({ fontSize, color: '#333' })}>{text}</Text>
    </View>
  )
}

// 3. 带边框文字组件
export const BorderedText: FC<BorderedTextElement> = ({
  text,
  fontSize = 14,
  padding = 10,
  borderWidth = 2,
  borderColor = '#FF9800',
  backgroundColor = '#FFF3E0',
}) => {
  return (
    <View style={scaleStyle({
      paddingLeft: padding,
      paddingRight: padding,
      paddingTop: padding / 2,
      paddingBottom: padding / 2,
      borderWidth,
      borderStyle: 'solid' as const,
      borderColor,
      backgroundColor,
      borderRadius: 6,
    })}>
      <Text style={scaleStyle({ fontSize, color: '#333', fontWeight: '500' as const })}>{text}</Text>
    </View>
  )
}

// 4. 大字体+小字体组件
export const LargeSmallText: FC<LargeSmallTextElement> = ({
  largeText,
  smallText,
  largeFontSize = 18,
  smallFontSize = 12,
  largeWeight = 'bold',
  smallWeight = 'normal',
}) => {
  return (
    <View style={scaleStyle({ 
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: 4,
      flexWrap: 'nowrap',
    })}>
      <Text style={scaleStyle({ 
        fontSize: largeFontSize, 
        fontWeight: largeWeight,
        color: '#333',
      })}>
        {largeText}
      </Text>
      <Text style={scaleStyle({ 
        fontSize: smallFontSize, 
        fontWeight: smallWeight,
        color: '#666',
      })}>
        {smallText}
      </Text>
    </View>
  )
}

// 5. 按钮组件
export const Button: FC<ButtonElement> = ({
  text,
  height = 40,
  padding = 12,
  isDoubleHeight = false,
  backgroundColor = '#4CAF50',
  textColor = 'white',
}) => {
  const actualHeight = isDoubleHeight ? height * 2 : height
  
  return (
    <View style={scaleStyle({
      height: actualHeight,
      backgroundColor,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      paddingLeft: padding,
      paddingRight: padding,
    })}>
      <Text style={scaleStyle({ 
        color: textColor, 
        fontSize: 14, 
        fontWeight: 'bold',
        textAlign: 'center',
      })}>
        {text}
      </Text>
    </View>
  )
}

// ==================== 元素渲染器 ====================

export const renderElement = (element: LayoutElement) => {
  switch (element.type) {
    case 'small-icon':
      return <SmallIcon {...element} />
    case 'text-with-icon':
      return <TextWithIcon {...element} />
    case 'bordered-text':
      return <BorderedText {...element} />
    case 'large-small-text':
      return <LargeSmallText {...element} />
    case 'button':
      return <Button {...element} />
    default:
      return null
  }
}

// ==================== 宽度计算辅助函数 ====================

// 估算文字宽度 (粗略计算,实际应该用测量)
export const estimateTextWidth = (text: string, fontSize: number, isBold = false): number => {
  // 中文字符约等于 fontSize,英文字符约为 fontSize * 0.6
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length
  const otherChars = text.length - chineseChars
  const baseWidth = chineseChars * fontSize + otherChars * fontSize * 0.6
  return isBold ? baseWidth * 1.1 : baseWidth
}

// 计算元素宽度
export const calculateElementWidth = (element: LayoutElement): number => {
  switch (element.type) {
    case 'small-icon':
      return element.size || 24
      
    case 'text-with-icon': {
      const iconSize = element.iconSize || 20
      const textWidth = estimateTextWidth(element.text, element.fontSize || 14)
      return iconSize + 4 + textWidth  // icon + gap + text
    }
      
    case 'bordered-text': {
      const padding = (element.padding || 10) * 2
      const borderWidth = (element.borderWidth || 2) * 2
      const textW = estimateTextWidth(element.text, element.fontSize || 14)
      return textW + padding + borderWidth
    }
      
    case 'large-small-text': {
      const largeW = estimateTextWidth(element.largeText, element.largeFontSize || 18, element.largeWeight === 'bold')
      const smallW = estimateTextWidth(element.smallText, element.smallFontSize || 12, element.smallWeight === 'bold')
      return Math.max(largeW, smallW)
    }
      
    case 'button':
      return element.width || 100
      
    default:
      return 0
  }
}

// 计算元素高度
export const calculateElementHeight = (element: LayoutElement): number => {
  switch (element.type) {
    case 'small-icon':
      return element.size || 24
      
    case 'text-with-icon':
      return element.iconSize || 20
      
    case 'bordered-text': {
      const padding = (element.padding || 10)
      const fontSize = element.fontSize || 14
      return fontSize + padding
    }
      
    case 'large-small-text': {
      const largeH = element.largeFontSize || 18
      const smallH = element.smallFontSize || 12
      return largeH + smallH + 4  // gap
    }
      
    case 'button': {
      const height = element.height || 40
      return element.isDoubleHeight ? height * 2 : height
    }
      
    default:
      return 0
  }
}
