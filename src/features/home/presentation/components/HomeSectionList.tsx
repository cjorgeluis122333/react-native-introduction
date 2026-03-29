import { StyleSheet, View } from 'react-native';

import { InfoCard } from '../../../../shared/components/InfoCard';
import { spacing } from '../../../../shared/theme/spacing';
import type { HomeSection } from '../../domain/entities/home-content';

type HomeSectionListProps = {
  sections: HomeSection[];
};

export function HomeSectionList({ sections }: HomeSectionListProps) {
  return (
    <View style={styles.list}>
      {sections.map((section) => (
        <InfoCard
          key={section.id}
          title={section.title}
          description={section.description}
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
