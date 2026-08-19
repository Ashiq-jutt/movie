import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { type } from '../theme/typography';
import { d, layout } from '../theme/metrics';

export const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <Text style={[type.section, styles.root]}>{title}</Text>
);

const styles = StyleSheet.create({
  root: {
    marginHorizontal: layout.gutter,
    marginBottom: d(34),
  },
});
