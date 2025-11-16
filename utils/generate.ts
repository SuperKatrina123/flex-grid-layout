import type { LayoutElement } from '../components/elements'

export const ICON_MAP: { [key: string]: any } = {
  'icon1': require('../assets/alert.png'),
  'icon2': require('../assets/edit.png'),
  'icon3': require('../assets/heart.png'),
  'icon4': require('../assets/home.png'),
  'icon5': require('../assets/star.png'),
}

const randomIcon = () => {
  const IconKeys = Object.keys(ICON_MAP)
  const key = IconKeys[Math.floor(Math.random() * IconKeys.length)]
  return ICON_MAP[key]
}
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min
const randomPick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

const TEXTS = {
  short: ['热卖', '新品', '特价', '推荐', '优选', '精品', '包邮', '秒杀'],
  medium: ['特价商品', '限时优惠', '部分包邮', '7天退换', '新品上市', '热销爆款', '会员专享'],
  long: ['限时特惠活动中请快抢购吧', '购买即享受免费配送服务', '精选优质商品你值得拥有', '会员专享更多优惠福利快购买吧', '新品上市抢先体验好物你还在等什么快'],
  prices: ['¥99', '¥199', '¥299', '¥999'],
  buttons: ['购买', '立即购买', '查看详情', '加入购物车'],
}

const COLORS = {
  red: { border: '#FF5722', bg: '#FFEBEE' },
  orange: { border: '#FF9800', bg: '#FFF3E0' },
  green: { border: '#4CAF50', bg: '#E8F5E9' },
  blue: { border: '#2196F3', bg: '#E3F2FD' },
}

// 创建小图标
const createSmallIcon = (id: string, column: 'left' | 'right'): LayoutElement => ({
  id,
  type: 'small-icon',
  column,
  iconSource: randomIcon(),
  size: randomPick([20, 24]),
})

// 创建带边框文字(小尺寸)
const createSmallBorderedText = (id: string, column: 'left' | 'right'): LayoutElement => {
  const color = randomPick(Object.values(COLORS))
  return {
    id,
    type: 'bordered-text',
    column,
    text: randomPick(TEXTS.short),
    fontSize: 12,
    padding: 6,
    borderWidth: 1,
    borderColor: color.border,
    backgroundColor: color.bg,
  }
}

// 创建文字+图标
const createTextWithIcon = (id: string, column: 'left' | 'right'): LayoutElement => ({
  id,
  type: 'text-with-icon',
  column,
  text: randomPick([...TEXTS.short, ...TEXTS.medium]),
  iconSource: randomIcon(),
  iconSize: 18,
  fontSize: 14,
})

// 创建大小字体组合
const createLargeSmallText = (id: string, column: 'left' | 'right'): LayoutElement => ({
  id,
  type: 'large-small-text',
  column,
  largeText: randomPick(TEXTS.prices),
  smallText: '起',
  largeFontSize: randomPick([18, 20, 24]),
  smallFontSize: 12,
  largeWeight: 'bold',
  smallWeight: 'normal',
})

// 创建按钮
const createButton = (id: string): LayoutElement => ({
  id,
  type: 'button',
  column: 'right',
  text: randomPick(TEXTS.buttons),
  height: 40,
  isDoubleHeight: false,
  backgroundColor: randomPick(['#FF5722', '#4CAF50', '#2196F3']),
  textColor: 'white',
  padding: 12,
})

/**
 * 生成一行的左侧元素
 * 30%概率生成多个小元素,70%概率生成单个元素
 */
const generateLeftRow = (cardId: string, rowIndex: number): LayoutElement[] => {
  const elements: LayoutElement[] = []
  const baseId = `${cardId}-L${rowIndex}`
  
  const rand = Math.random()
  
  if (rand < 0.3) {
    // 30%: 多个小图标 (2-4个)
    const count = randomInt(2, 4)
    for (let i = 0; i < count; i++) {
      elements.push(createSmallIcon(`${baseId}-${i}`, 'left'))
    }
  } else if (rand < 0.5) {
    // 20%: 多个小标签 (2-3个)
    const count = randomInt(2, 3)
    for (let i = 0; i < count; i++) {
      elements.push(createSmallBorderedText(`${baseId}-${i}`, 'left'))
    }
  } else if (rand < 0.7) {
    // 20%: 混合(图标+标签)
    elements.push(createSmallIcon(`${baseId}-0`, 'left'))
    elements.push(createSmallBorderedText(`${baseId}-1`, 'left'))
  } else {
    // 30%: 单个大元素
    const types = ['text-with-icon', 'large-small-text', 'bordered-text']
    const type = randomPick(types)
    
    if (type === 'text-with-icon') {
      elements.push(createTextWithIcon(baseId, 'left'))
    } else {
      const color = randomPick(Object.values(COLORS))
      elements.push({
        id: baseId,
        type: 'bordered-text',
        column: 'left',
        text: randomPick(TEXTS.medium),
        fontSize: 14,
        padding: 10,
        borderWidth: 2,
        borderColor: color.border,
        backgroundColor: color.bg,
      })
    }
  }
  
  return elements
}

/**
 * 生成一行的右侧元素
 */
const generateRightRow = (cardId: string, rowIndex: number): LayoutElement[] => {
  const elements: LayoutElement[] = []
  const baseId = `${cardId}-R${rowIndex}`
  
  const rand = Math.random()
  
  if (rand < 0.4) {
    // 40%: 按钮
    elements.push(createButton(baseId))
  } else if (rand < 0.6) {
    // 20%: 价格
    elements.push(createLargeSmallText(baseId, 'right'))
  } else if (rand < 0.8) {
    // 20%: 文字+图标
    elements.push(createTextWithIcon(baseId, 'right'))
  } else {
    // 20%: 多个小标签
    const count = randomInt(1, 2)
    for (let i = 0; i < count; i++) {
      elements.push(createSmallBorderedText(`${baseId}-${i}`, 'right'))
    }
  }
  
  return elements
}

export interface CardData {
  id: string
  leftRows: LayoutElement[][]   // 左列按行分组
  rightRows: LayoutElement[][]  // 右列按行分组
}

/**
 * 生成随机卡片数据
 */
export const generateRandomCard = (cardId: string): CardData => {
  const leftRowCount = randomInt(3, 6)   // 左侧3-6行
  const rightRowCount = randomInt(2, 4)  // 右侧2-4行
  
  const leftRows: LayoutElement[][] = []
  const rightRows: LayoutElement[][] = []
  
  for (let i = 0; i < leftRowCount; i++) {
    leftRows.push(generateLeftRow(cardId, i))
  }
  
  for (let i = 0; i < rightRowCount; i++) {
    rightRows.push(generateRightRow(cardId, i))
  }
  
  return {
    id: cardId,
    leftRows,
    rightRows,
  }
}

/**
 * 生成多个卡片
 */
export const generateRandomCards = (count: number): CardData[] => {
  return Array.from({ length: count }, (_, i) => 
    generateRandomCard(`card-${i + 1}`)
  )
}
