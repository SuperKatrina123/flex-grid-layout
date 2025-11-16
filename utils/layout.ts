import { LayoutElement, calculateElementWidth } from '../components/elements'

/**
 * 布局行 - 每一行包含左侧的多个元素和右侧的多个元素
 */
export interface LayoutRow {
  rowIndex: number
  leftElements: LayoutElement[]   // 左侧可能有多个元素
  rightElements: LayoutElement[]  // 右侧可能有多个元素
  leftTotalWidth: number          // 左侧所有元素的总宽度
  rightTotalWidth: number         // 右侧所有元素的总宽度
  canFit: boolean                 // 是否能在一行内显示
}

/**
 * 布局结果
 */
export interface StairLayoutResult {
  rows: LayoutRow[]
  totalRows: number
  rightStartRow: number
}

/**
 * 计算一组元素的总宽度(包含间距)
 * @param elements 元素数组
 * @param gap 元素之间的间距
 * @param containerPadding 容器内边距
 * @param containerBorder 容器边框宽度
 */
const calculateRowWidth = (
  elements: LayoutElement[], 
  gap = 0,
  containerPadding = 0,
  containerBorder = 0
): number => {
  if (elements.length === 0) return 0
  
  const widths = elements.map(e => calculateElementWidth(e))
  const totalElementWidth = widths.reduce((sum, w) => sum + w, 0)
  const totalGap = (elements.length - 1) * gap
  const containerInnerSide = (containerPadding + containerBorder) * 2
  
  return Math.ceil(totalElementWidth + totalGap + containerInnerSide)
}

/**
 * 计算阶梯式布局
 * 支持每行多个元素
 */
export const calculateStairLayout = (
  leftElementGroups: LayoutElement[][],  // 左列按行分组的元素
  rightElementGroups: LayoutElement[][], // 右列按行分组的元素
  containerWidth = 375, // 容器总宽度
  mainGap = 12,      // 左右列之间安全距离
): StairLayoutResult => {
  const leftRowCount = leftElementGroups.length
  const rightRowCount = rightElementGroups.length
  
  if (leftRowCount === 0 && rightRowCount === 0) {
    return { rows: [], totalRows: 0, rightStartRow: 0 }
  }
  
  // 计算每一行的宽度
  // 参照leftInfoBox和rightInfoBox的样式
  const leftWidths = leftElementGroups.map(group => calculateRowWidth(group, 4, 6, 1))
  const rightWidths = rightElementGroups.map(group => calculateRowWidth(group))
  
  /**
   * 尝试将右列从指定行开始放置
   * 返回: { canPlace: boolean, conflictRow: number }
   * conflictRow: -1表示没有冲突, >=0表示第一个冲突的行
   */
  const tryPlacement = (startRow: number): { canPlace: boolean; conflictRow: number } => {
    for (let i = 0; i < rightRowCount; i++) {
      const currentRow = startRow + i
      
      if (currentRow < leftRowCount) {
        const leftWidth = leftWidths[currentRow]
        const rightWidth = rightWidths[i]
        const totalWidth = leftWidth + mainGap + rightWidth
        const canFit = totalWidth <= containerWidth
        
        if (!canFit) {
          return { canPlace: false, conflictRow: i }
        }
      }
    }
    return { canPlace: true, conflictRow: -1 }
  }
  
  // 从上往下找最优位置,但优先考虑底部对齐
  let bestStartRow = leftRowCount // 默认放在左列下面
  
  // 先尝试底部对齐的位置(让右列最后一行和左列最后一行对齐)
  const bottomAlignedRow = Math.max(0, leftRowCount - rightRowCount)
  
  const bottomResult = tryPlacement(bottomAlignedRow)
  if (bottomResult.canPlace) {
    // 底部对齐能放下,就用这个位置,不再往上找
    bestStartRow = bottomAlignedRow
  } else {
    // 底部对齐放不下,从第0行开始往下找第一个能放下的位置
    let found = false
    for (let startRow = 0; startRow <= leftRowCount; startRow++) {
      const result = tryPlacement(startRow)
      if (result.canPlace) {
        bestStartRow = startRow
        found = true
        break
      }
    }
  }
  
  // 构建布局行
  const totalRows = Math.max(leftRowCount, bestStartRow + rightRowCount)
  const rows: LayoutRow[] = []
  
  for (let i = 0; i < totalRows; i++) {
    const leftElements = i < leftRowCount ? leftElementGroups[i] : []
    const rightElements = (i >= bestStartRow && i < bestStartRow + rightRowCount)
      ? rightElementGroups[i - bestStartRow]
      : []
    
    const leftTotalWidth = leftElements.length > 0 && i < leftRowCount ? leftWidths[i] : 0
    const rightTotalWidth = rightElements.length > 0 && (i - bestStartRow) >= 0 && (i - bestStartRow) < rightRowCount 
      ? rightWidths[i - bestStartRow] 
      : 0
    
    const canFit = leftElements.length > 0 && rightElements.length > 0
      ? (leftTotalWidth + mainGap + rightTotalWidth <= containerWidth)
      : true
    
    rows.push({
      rowIndex: i,
      leftElements,
      rightElements,
      leftTotalWidth,
      rightTotalWidth,
      canFit,
    })
  }
  
  return {
    rows,
    totalRows,
    rightStartRow: bestStartRow,
  }
}
