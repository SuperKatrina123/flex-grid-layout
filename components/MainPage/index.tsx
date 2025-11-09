import { ScrollView, View } from "react-native";
import { styles } from "./style";

const MainPage: React.FC = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card} />
        <View style={styles.card} />
        <View style={styles.card} />
    </ScrollView>
  );
}
export default MainPage;