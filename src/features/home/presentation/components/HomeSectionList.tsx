import { StyleSheet, View } from 'react-native';

import { ActionCard } from '../../../../shared/components/ActionCard';
import { spacing } from '../../../../shared/theme/spacing';
import type { HomeMenuItem } from '../../domain/entities/home-content';

type HomeSectionListProps = {
  items: HomeMenuItem[];
  onPressItem: (item: HomeMenuItem) => void;
};

export function HomeSectionList({ items, onPressItem }: HomeSectionListProps) {
  return (
    <View style={styles.list}>
      {items.map((item) => (
        <ActionCard
          description={item.description}
          key={item.route}
          onPress={() => onPressItem(item)}
          title={item.title}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.lg,
  },
});
