import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const DESIGN_WIDTH = 375; // 设计稿宽度

const scale = (size: number): number => (width / DESIGN_WIDTH) * size;

/**
 * 自动为样式对象中的所有尺寸属性应用 scale 转换
 * 支持的属性：width, height, padding, margin, borderRadius, borderWidth, fontSize 等
 */
const scaleStyle = <T extends Record<string, any>>(style: T): T => {
  const scaleProps = [
    'width',
    'height',
    'padding',
    'paddingTop',
    'paddingBottom',
    'paddingLeft',
    'paddingRight',
    'margin',
    'marginTop',
    'marginBottom',
    'marginLeft',
    'marginRight',
    'borderRadius',
    'borderWidth',
    'fontSize',
    'lineHeight',
    'gap',
    'top',
    'bottom',
    'left',
    'right',
  ];

  const scaledStyle: Record<string, any> = {};

  Object.entries(style).forEach(([key, value]) => {
    if (scaleProps.includes(key) && typeof value === 'number') {
      scaledStyle[key] = scale(value);
    } else {
      scaledStyle[key] = value;
    }
  });

  return scaledStyle as T;
};

export { scale, scaleStyle };

