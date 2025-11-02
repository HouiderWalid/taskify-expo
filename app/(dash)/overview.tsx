import SmallStatsCards from '../../components/SmallStatsCards';
import { SafeAreaView } from 'react-native-safe-area-context';

export default () => {

  return (
    <SafeAreaView
      style={{ gap: 10, padding: 10, flex: 1 }}
      edges={['bottom']}>
      <SmallStatsCards />
    </SafeAreaView>
  );
};
