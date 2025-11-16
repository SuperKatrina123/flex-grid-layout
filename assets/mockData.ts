import { CardData } from "../utils/generate";

const mockData: CardData[] = [
    // Case 1: 第0行就能并排,后续都能并排
    {
      id: 'Case1-第0行开始并排',
      leftRows: [
        // 第0行: 2个小图标 (宽度小)
        [
          { id: 'L0-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
          { id: 'L0-1', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 24 },
        ],
        // 第1行: 1个短标签
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '包邮', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
        ],
        // 第2行: 2个小图标
        [
          { id: 'L2-0', type: 'small-icon', column: 'left', iconSource: 'icon3', size: 24 },
          { id: 'L2-1', type: 'small-icon', column: 'left', iconSource: 'icon4', size: 24 },
        ],
      ],
      rightRows: [
        // 第0行: 按钮
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '购买', height: 36, backgroundColor: '#FF5722', textColor: 'white' },
        ],
        // 第1行: 价格
        [
          { id: 'R1-0', type: 'large-small-text', column: 'right', largeText: '¥99', smallText: '起', largeFontSize: 20, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
      ],
    },
    
    // Case 2: 第0行太宽,从第1行开始并排
    {
      id: 'Case2-第0行太宽第1行开始',
      leftRows: [
        // 第0行: 很长的文字 (宽度大)
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '这是一段很长很长的文字内容测试宽度', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第1行: 短标签
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '优惠', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
        ],
        // 第2行: 2个小图标
        [
          { id: 'L2-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
          { id: 'L2-1', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 24 },
        ],
      ],
      rightRows: [
        // 第0行: 按钮
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '立即购买', height: 40, backgroundColor: '#2196F3', textColor: 'white' },
        ],
        // 第1行: 价格
        [
          { id: 'R1-0', type: 'large-small-text', column: 'right', largeText: '¥299', smallText: '起', largeFontSize: 20, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
      ],
    },
    
    // Case 3: 第0、1行都太宽,从第2行开始并排
    {
      id: 'Case3-前2行太宽第2行开始',
      leftRows: [
        // 第0行: 长文字
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '超长文字内容测试宽度是否超出', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第1行: 3个标签
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '包邮', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
          { id: 'L1-1', type: 'bordered-text', column: 'left', text: '退换', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
          { id: 'L1-2', type: 'bordered-text', column: 'left', text: '保修', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#2196F3', backgroundColor: '#E3F2FD' },
        ],
        // 第2行: 1个小图标
        [
          { id: 'L2-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
        ],
        // 第3行: 短标签
        [
          { id: 'L3-0', type: 'bordered-text', column: 'left', text: '新品', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF9800', backgroundColor: '#FFF3E0' },
        ],
      ],
      rightRows: [
        // 第0行: 按钮
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '购买', height: 36, backgroundColor: '#FF5722', textColor: 'white' },
        ],
        // 第1行: 价格
        [
          { id: 'R1-0', type: 'large-small-text', column: 'right', largeText: '¥199', smallText: '起', largeFontSize: 20, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
      ],
    },
    
    // Case 4: 左5行右1行,右列应该找到合适位置插入
    {
      id: 'Case4-左5行右1行',
      leftRows: [
        // 第0行: 长文字
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '第一行长文字测试', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第1行: 2个小图标
        [
          { id: 'L1-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
          { id: 'L1-1', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 24 },
        ],
        // 第2行: 长文字
        [
          { id: 'L2-0', type: 'text-with-icon', column: 'left', text: '第三行也是长文字', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第3行: 1个小图标
        [
          { id: 'L3-0', type: 'small-icon', column: 'left', iconSource: 'icon3', size: 24 },
        ],
        // 第4行: 短标签
        [
          { id: 'L4-0', type: 'bordered-text', column: 'left', text: '促销', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
        ],
      ],
      rightRows: [
        // 第0行: 按钮
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '购买', height: 36, backgroundColor: '#4CAF50', textColor: 'white' },
        ],
      ],
    },
    
    // Case 5: 左侧前4行都很长,右列只能从第4行开始
    {
      id: 'Case5-前4行都长第4行开始',
      leftRows: [
        // 第0行: 长文字
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '这是第一行的超长文字内容是第一行', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第1行: 长文字
        [
          { id: 'L1-0', type: 'text-with-icon', column: 'left', text: '第二行也是很长的文字', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第2行: 多个标签
        [
          { id: 'L2-0', type: 'bordered-text', column: 'left', text: '包邮', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
          { id: 'L2-1', type: 'bordered-text', column: 'left', text: '退换', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
          { id: 'L2-2', type: 'bordered-text', column: 'left', text: '保修', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#2196F3', backgroundColor: '#E3F2FD' },
        ],
        // 第3行: 长文字
        [
          { id: 'L3-0', type: 'text-with-icon', column: 'left', text: '第四行继续长文字测试测试测试测试', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第4行: 终于短了!
        [
          { id: 'L4-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
        ],
        // 第5行: 短标签
        [
          { id: 'L5-0', type: 'bordered-text', column: 'left', text: '新品', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF9800', backgroundColor: '#FFF3E0' },
        ],
      ],
      rightRows: [
        // 第0行: 按钮
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '购买', height: 40, backgroundColor: '#FF5722', textColor: 'white' },
        ],
        // 第1行: 价格
        [
          { id: 'R1-0', type: 'large-small-text', column: 'right', largeText: '¥599', smallText: '起', largeFontSize: 20, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
      ],
    },
    
    // Case 6: 左侧全是长元素,右列被挤到最后
    {
      id: 'Case6-左侧全长右列最后',
      leftRows: [
        // 第0行: 长文字
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '超级长的第一行文字内容测试', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第1行: 多标签
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '包邮', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
          { id: 'L1-1', type: 'bordered-text', column: 'left', text: '退换', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
          { id: 'L1-2', type: 'bordered-text', column: 'left', text: '保修', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#2196F3', backgroundColor: '#E3F2FD' },
          { id: 'L1-3', type: 'bordered-text', column: 'left', text: '质保', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF9800', backgroundColor: '#FFF3E0' },
          { id: 'L1-3', type: 'bordered-text', column: 'left', text: '无理由', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF9800', backgroundColor: '#FFF3E0' },
        ],
        // 第2行: 长文字
        [
          { id: 'L2-0', type: 'text-with-icon', column: 'left', text: '第三行的长文字内容继续', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第3行: 长文字
        [
          { id: 'L3-0', type: 'text-with-icon', column: 'left', text: '第四行还是长文字哦', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
      ],
      rightRows: [
        // 第0行: 按钮
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '立即购买', height: 40, backgroundColor: '#2196F3', textColor: 'white' },
        ],
        // 第1行: 价格
        [
          { id: 'R1-0', type: 'large-small-text', column: 'right', largeText: '¥899', smallText: '起', largeFontSize: 20, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        // 第2行: 标签
        [
          { id: 'R2-0', type: 'bordered-text', column: 'right', text: '热卖', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
        ],
      ],
    },
    
    // Case 7: 左侧长短交替,右列找缝隙插入
    {
      id: 'Case7-长短交替找缝隙',
      leftRows: [
        // 第0行: 长文字
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '第一行很长的文字内容', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第1行: 短(1个小图标)
        [
          { id: 'L1-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
        ],
        // 第2行: 长文字
        [
          { id: 'L2-0', type: 'text-with-icon', column: 'left', text: '第三行又是长文字', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第3行: 短(2个小图标)
        [
          { id: 'L3-0', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 24 },
          { id: 'L3-1', type: 'small-icon', column: 'left', iconSource: 'icon3', size: 24 },
        ],
        // 第4行: 长文字
        [
          { id: 'L4-0', type: 'text-with-icon', column: 'left', text: '第五行继续长文字', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第5行: 短标签
        [
          { id: 'L5-0', type: 'bordered-text', column: 'left', text: '优惠', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
        ],
      ],
      rightRows: [
        // 第0行: 按钮
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '购买', height: 38, backgroundColor: '#FF5722', textColor: 'white' },
        ],
        // 第1行: 价格
        [
          { id: 'R1-0', type: 'large-small-text', column: 'right', largeText: '¥399', smallText: '起', largeFontSize: 20, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        // 第2行: 标签
        [
          { id: 'R2-0', type: 'bordered-text', column: 'right', text: '促销', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF9800', backgroundColor: '#FFF3E0' },
        ],
      ],
    },
    
    // Case 8: 左侧前2行长,右侧前2行也长
    {
      id: 'Case8-左右前2行都长',
      leftRows: [
        // 第0行: 长文字
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '左侧第一行超长文字内容', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第1行: 多标签
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '包邮', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
          { id: 'L1-1', type: 'bordered-text', column: 'left', text: '退换', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
          { id: 'L1-2', type: 'bordered-text', column: 'left', text: '保修', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#2196F3', backgroundColor: '#E3F2FD' },
        ],
        // 第2行: 短
        [
          { id: 'L2-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
        ],
        // 第3行: 短
        [
          { id: 'L3-0', type: 'bordered-text', column: 'left', text: '热卖', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF9800', backgroundColor: '#FFF3E0' },
        ],
      ],
      rightRows: [
        // 第0行: 长按钮
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '立即加入购物车', height: 40, backgroundColor: '#FF5722', textColor: 'white' },
        ],
        // 第1行: 长文字+价格
        [
          { id: 'R1-0', type: 'text-with-icon', column: 'right', text: '限时特惠', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第2行: 短价格
        [
          { id: 'R2-0', type: 'large-small-text', column: 'right', largeText: '¥99', smallText: '起', largeFontSize: 20, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
      ],
    },
    
    // Case 9: 左侧短,右侧前2行长
    {
      id: 'Case9-左短右前2行长',
      leftRows: [
        // 第0行: 短(2个小图标)
        [
          { id: 'L0-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
          { id: 'L0-1', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 24 },
        ],
        // 第1行: 短标签
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '新品', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
        ],
        // 第2行: 短
        [
          { id: 'L2-0', type: 'small-icon', column: 'left', iconSource: 'icon3', size: 24 },
        ],
      ],
      rightRows: [
        // 第0行: 长按钮
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '查看详细信息', height: 40, backgroundColor: '#2196F3', textColor: 'white' },
        ],
        // 第1行: 长文字
        [
          { id: 'R1-0', type: 'text-with-icon', column: 'right', text: '限时优惠活动千万别错过厂家亏本甩卖请注意', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第2行: 短价格
        [
          { id: 'R2-0', type: 'large-small-text', column: 'right', largeText: '¥199', smallText: '起', largeFontSize: 20, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
      ],
    },
    
    // Case 10: 左侧第1、2行长,右侧第1、2行长
    {
      id: 'Case10-左右1-2行都长',
      leftRows: [
        // 第0行: 短
        [
          { id: 'L0-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
        ],
        // 第1行: 长
        [
          { id: 'L1-0', type: 'text-with-icon', column: 'left', text: '第二行很长的文字内容', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        // 第2行: 长(多标签)
        [
          { id: 'L2-0', type: 'bordered-text', column: 'left', text: '包邮', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
          { id: 'L2-1', type: 'bordered-text', column: 'left', text: '退换', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
          { id: 'L2-2', type: 'bordered-text', column: 'left', text: '质保', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#2196F3', backgroundColor: '#E3F2FD' },
        ],
        // 第3行: 短
        [
          { id: 'L3-0', type: 'bordered-text', column: 'left', text: '热卖', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF9800', backgroundColor: '#FFF3E0' },
        ],
      ],
      rightRows: [
        // 第0行: 短价格
        [
          { id: 'R0-0', type: 'large-small-text', column: 'right', largeText: '¥99', smallText: '起', largeFontSize: 20, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        // 第1行: 长按钮
        [
          { id: 'R1-0', type: 'button', column: 'right', text: '立即购买', height: 40, backgroundColor: '#FF5722', textColor: 'white' },
        ],
        // 第2行: 长文字
        [
          { id: 'R2-0', type: 'text-with-icon', column: 'right', text: '限时特价', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
      ],
    },

    // Case 11: 4图标+标签，对比按钮
    {
      id: 'Case11-多图标对比',
      leftRows: [
        [
          { id: 'L0-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 28 },
          { id: 'L0-1', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 28 },
          { id: 'L0-2', type: 'small-icon', column: 'left', iconSource: 'icon3', size: 28 },
          { id: 'L0-3', type: 'small-icon', column: 'left', iconSource: 'icon4', size: 28 },
        ],
        [
          { id: 'L1-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 28 },
          { id: 'L1-1', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 28 },
          { id: 'L1-2', type: 'small-icon', column: 'left', iconSource: 'icon3', size: 28 },
          { id: 'L1-3', type: 'small-icon', column: 'left', iconSource: 'icon4', size: 28 },
          { id: 'L1-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 28 },
          { id: 'L1-1', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 28 },
          { id: 'L1-2', type: 'small-icon', column: 'left', iconSource: 'icon3', size: 28 },
          { id: 'L1-3', type: 'small-icon', column: 'left', iconSource: 'icon4', size: 28 },
        ],
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '爆款', fontSize: 13, padding: 9, borderWidth: 1, borderColor: '#E91E63', backgroundColor: '#FCE4EC' },
          { id: 'L1-1', type: 'bordered-text', column: 'left', text: '秒杀', fontSize: 13, padding: 9, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'large-small-text', column: 'right', largeText: '¥399', smallText: '起', largeFontSize: 24, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        [
          { id: 'R1-0', type: 'button', column: 'right', text: '去购买', height: 42, backgroundColor: '#E91E63', textColor: 'white' },
        ],
      ],
    },

    // Case 12: 文字+标签混排
    {
      id: 'Case12-文字标签混排',
      leftRows: [
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '今日推荐商品绝对不容错过错过后悔一年', iconSource: 'icon5', iconSize: 24, fontSize: 15 },
        ],
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '包邮', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#00695C', backgroundColor: '#E0F2F1' },
          { id: 'L1-1', type: 'bordered-text', column: 'left', text: '保险', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#1976D2', backgroundColor: '#E3F2FD' },
          { id: 'L1-2', type: 'bordered-text', column: 'left', text: '返现', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#F57C00', backgroundColor: '#FFF3E0' },
        ],
        [
          { id: 'L2-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 26 },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'large-small-text', column: 'right', largeText: '¥129', smallText: '元', largeFontSize: 22, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        [
          { id: 'R1-0', type: 'button', column: 'right', text: '购买', height: 38, backgroundColor: '#00695C', textColor: 'white' },
        ],
      ],
    },

    // Case 13: 多行标签布局
    {
      id: 'Case13-多行标签',
      leftRows: [
        [
          { id: 'L0-0', type: 'bordered-text', column: 'left', text: '免邮', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#1976D2', backgroundColor: '#E3F2FD' },
          { id: 'L0-1', type: 'bordered-text', column: 'left', text: '保障', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#388E3C', backgroundColor: '#E8F5E9' },
          { id: 'L0-2', type: 'bordered-text', column: 'left', text: '正品', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#F57C00', backgroundColor: '#FFF3E0' },
        ],
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '返现', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#C2185B', backgroundColor: '#FCE4EC' },
          { id: 'L1-1', type: 'bordered-text', column: 'left', text: '限时', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#E91E63', backgroundColor: '#F8BBD0' },
        ],
        [
          { id: 'L2-0', type: 'small-icon', column: 'left', iconSource: 'icon5', size: 24 },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '立即买', height: 48, backgroundColor: '#E91E63', textColor: 'white' },
        ],
      ],
    },

    // Case 14: 简洁文字+按钮
    {
      id: 'Case14-简洁文字',
      leftRows: [
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '精选好物', iconSource: 'icon5', iconSize: 22, fontSize: 14 },
        ],
        [
          { id: 'L1-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 32 },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'large-small-text', column: 'right', largeText: '¥49', smallText: '起', largeFontSize: 20, smallFontSize: 11, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        [
          { id: 'R1-0', type: 'button', column: 'right', text: '选购', height: 40, backgroundColor: '#3F51B5', textColor: 'white' },
        ],
      ],
    },

    // Case 15: 信息行数少于+价格行数
    {
      id: 'Case15信息行数少于价格',
      leftRows: [
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '新品', fontSize: 13, padding: 9, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'large-small-text', column: 'right', largeText: '¥199', smallText: '起', largeFontSize: 24, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        [
          { id: 'R1-0', type: 'button', column: 'right', text: '购买', height: 40, backgroundColor: '#FF5722', textColor: 'white' },
        ],
      ],
    },

    // Case 16: 复杂标签组合
    {
      id: 'Case16-复杂标签',
      leftRows: [
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '限时秒杀', iconSource: 'icon5', iconSize: 26, fontSize: 15 },
        ],
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '仅剩', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#D32F2F', backgroundColor: '#FFEBEE' },
          { id: 'L1-1', type: 'bordered-text', column: 'left', text: '库存不足', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#D32F2F', backgroundColor: '#FFEBEE' },
        ],
        [
          { id: 'L2-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 28 },
          { id: 'L2-1', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 28 },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '秒杀', height: 50, backgroundColor: '#D32F2F', textColor: 'white' },
        ],
      ],
    },

    // Case 17: 会员价格展示
    {
      id: 'Case17-会员价格',
      leftRows: [
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '会员价', iconSource: 'icon5', iconSize: 24, fontSize: 15 },
        ],
        [
          { id: 'L1-0', type: 'small-icon', column: 'left', iconSource: 'vip', size: 28 },
        ],
        [
          { id: 'L2-0', type: 'bordered-text', column: 'left', text: '会员专享', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#7B1FA2', backgroundColor: '#F3E5F5' },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'large-small-text', column: 'right', largeText: '¥699', smallText: '元', largeFontSize: 26, smallFontSize: 12, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        [
          { id: 'R1-0', type: 'button', column: 'right', text: '购买', height: 44, backgroundColor: '#7B1FA2', textColor: 'white' },
        ],
      ],
    },

    // Case 18: 多元素混排A
    {
      id: 'Case18-多元素混排A',
      leftRows: [
        [
          { id: 'L0-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 26 },
          { id: 'L0-1', type: 'small-icon', column: 'left', iconSource: 'icon2', size: 26 },
          { id: 'L0-2', type: 'small-icon', column: 'left', iconSource: 'icon3', size: 26 },
        ],
        [
          { id: 'L1-0', type: 'text-with-icon', column: 'left', text: '三重好礼', iconSource: 'icon5', iconSize: 20, fontSize: 14 },
        ],
        [
          { id: 'L2-0', type: 'bordered-text', column: 'left', text: '热卖', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'large-small-text', column: 'right', largeText: '¥299', smallText: '起', largeFontSize: 22, smallFontSize: 11, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        [
          { id: 'R1-0', type: 'button', column: 'right', text: '加购', height: 38, backgroundColor: '#FF5722', textColor: 'white' },
        ],
      ],
    },

    // Case 19: 多元素混排B
    {
      id: 'Case19-多元素混排B',
      leftRows: [
        [
          { id: 'L0-0', type: 'text-with-icon', column: 'left', text: '品质推荐', iconSource: 'icon5', iconSize: 24, fontSize: 15 },
        ],
        [
          { id: 'L1-0', type: 'bordered-text', column: 'left', text: '满199减30', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#1976D2', backgroundColor: '#E3F2FD' },
        ],
        [
          { id: 'L2-0', type: 'bordered-text', column: 'left', text: '优惠券', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#388E3C', backgroundColor: '#E8F5E9' },
        ],
        [
          { id: 'L3-0', type: 'small-icon', column: 'left', iconSource: 'icon1', size: 24 },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'button', column: 'right', text: '立即购', height: 46, backgroundColor: '#1976D2', textColor: 'white' },
        ],
      ],
    },

    // Case 20: 极简版本
    {
      id: 'Case20-极简版本',
      leftRows: [
        [
          { id: 'L0-0', type: 'bordered-text', column: 'left', text: '热卖', fontSize: 12, padding: 8, borderWidth: 1, borderColor: '#FF5722', backgroundColor: '#FFEBEE' },
        ],
      ],
      rightRows: [
        [
          { id: 'R0-0', type: 'large-small-text', column: 'right', largeText: '¥59', smallText: '起', largeFontSize: 18, smallFontSize: 10, largeWeight: 'bold', smallWeight: 'normal' },
        ],
        [
          { id: 'R1-0', type: 'button', column: 'right', text: '立即买', height: 36, backgroundColor: '#455A64', textColor: 'white' },
        ],
      ],
    },
];

/**
 * 深度应用因子到对象中的所有数值属性
 * @param value 要处理的值
 * @param factor 应用的因子
 */
const deepApplyFactor = (value: any, factor: number): any => {
  if (Array.isArray(value)) {
    return value.map((v) => deepApplyFactor(v, factor));
  }
  if (value && typeof value === 'object') {
    const out: any = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = deepApplyFactor(v, factor);
    }
    return out;
  }
  if (typeof value === 'number') {
    return Math.max(1, Math.round(value * factor));
  }
  return value;
};

/**
 * 根据模板生成指定数量的测试用例
 * @param count 需要生成的用例数量
 * @param mode 'repeat' = 直接重复, 'vary' = 应用尺寸变化
 */
const generateTestCases = (count: number, mode: 'repeat' | 'vary' = 'repeat') => {
  return Array.from({ length: count }, (_, index) => {
    const caseIndex = index % mockData.length;
    const template = mockData[caseIndex];
    const repetition = Math.floor(index / mockData.length);
    const factor = mode === 'vary' ? 1 + ((repetition % 5) - 2) * 0.05 : 1;

    const instance =
      factor === 1
        ? template
        : (deepApplyFactor(template, factor) as typeof template);

    return {
      ...instance,
      id: `${template.id}-${repetition + 1}-${index + 1}`,
    };
  });
};

// 生成100个测试用例
const testCases100 = generateTestCases(100, 'repeat');

export { generateTestCases, mockData, testCases100 };

