import { memo } from "react"
import { StyleSheet, Text, View } from "react-native"
import { CardData } from "../utils/generate"
import { calculateStairLayout, LayoutRow } from "../utils/layout"
import { scale, scaleStyle } from "../utils/transform"
import { LayoutElement, renderElement } from "./elements"

const Card = ({ item }: { item: CardData }) => {
  // 使用布局算法计算左右元素的位置
  const layout = calculateStairLayout(
    item.leftRows,
    item.rightRows,
    325,  // 内容区宽度 = 375 - 12*2 (margin) - 12*2 (padding) - 1*2 (borderWidth)
    6,   // 左右列安全距离
  )

  const leftTotal = item.leftRows.reduce((sum, row) => sum + row.length, 0)
  const rightTotal = item.rightRows.reduce((sum, row) => sum + row.length, 0)

  return (
    <View style={styles.cardBox}>
      {/* 标题 */}
      <View style={styles.cardTitleBox}>
        <Text style={styles.cardTitle}>
          {item.id}
        </Text>
        <Text style={styles.cardSubTitle}>
          左{item.leftRows.length}行({leftTotal}元素) | 右{item.rightRows.length}行({rightTotal}元素)
        </Text>
      </View>

      {/* 阶梯式布局渲染 - 使用绝对定位实现锯齿效果 */}
      <View style={{ ...styles.layoutBox, minHeight: layout.totalRows * scale(46) }}>
        {layout.rows.map((row: LayoutRow) => {
          const topPosition = row.rowIndex * scale(46) // 每行间隔46 = 38 + 8
          return (
            <View key={row.rowIndex}>
              {/* 左侧元素组 */}
              {row.leftElements.length > 0 && (
                <View 
                  style={{
                    ...styles.leftInfoBox,
                    top: topPosition,
                    backgroundColor: row.canFit ? '#E8F5E9' : '#FFEBEE',
                    borderColor: row.canFit ? '#4CAF50' : '#FF5722',
                  }}>
                  {row.leftElements.map((element: LayoutElement) => (
                    <View key={element.id}>
                      {renderElement(element)}
                    </View>
                  ))}
                </View>
              )}

              {/* 右侧元素组 */}
              {row.rightElements.length > 0 && (
                <View 
                  style={{
                    ...styles.rightInfoBox,
                    top: topPosition,
                    ...(row.rightElements.some(e => e.type !== 'button') ? styles.rightInfoBoxExcpetBtn : {}),
                  }}>
                  {row.rightElements.map((element: LayoutElement) => (
                    <View key={element.id}>
                      {renderElement(element)}
                    </View>
                  ))}
                </View>
              )}
            </View>
          )
        })}
      </View>

      {/* 调试信息 */}
      <View style={styles.layoutInfoBox}>
        <Text style={styles.layoutInfoText}>
          💡 绿色=能并排 | 红色/橙色=宽度冲突 | 右列从行{layout.rightStartRow}开始
        </Text>
      </View>
    </View>
  )
}


const styles = StyleSheet.create({
    cardBox: scaleStyle({
        padding: 12,
        marginLeft: 12,
        marginRight: 12,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ADD8E6',
        borderStyle: 'solid',
        marginBottom: 6,
        boxSizing: 'border-box'
    }),
    cardTitleBox: scaleStyle({
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        paddingBottom: 5,
        borderBottomWidth: 1,
        borderBottomStyle: 'solid',
        borderBottomColor: '#E0E0E0',
    }),
    cardTitle: scaleStyle({
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
    }),
    cardSubTitle: scaleStyle({
        marginLeft: 2,
        fontSize: 10,
        color: '#999',
    }),
    layoutBox: scaleStyle({
        position: 'relative',
    }),
    layoutInfoBox: scaleStyle({
        marginTop: 12,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopStyle: 'solid',
        borderTopColor: '#E0E0E0',
    }),
    layoutInfoText: scaleStyle({
        fontSize: 11,
        color: '#999',
        lineHeight: 16,
    }),
    leftInfoBox: {
      position: 'absolute',
      left: 0,
      flexDirection: 'row',
      gap: 4,
      alignItems: 'center',
      padding: 6,
      borderRadius: 8,
      borderWidth: 1,
      borderStyle: 'solid',
    },
    rightInfoBox: {
      position: 'absolute',
      right: 0,
      padding: 6,
    },
    rightInfoBoxExcpetBtn: {
      borderRadius: 8,
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: '#90CAF9',
    }
});



export default memo(Card, (prevProps, nextProps) => {
    // 只有在id变化时才重新渲染
    return prevProps.item.id === nextProps.item.id
})