import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { CircleButton } from './CircleButton';
import { ArrowLeftIcon } from '../icons';
import { colors } from '../theme/colors';
import { d, layout } from '../theme/metrics';
import { type } from '../theme/typography';

type Props = {
  title?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  tone?: 'glass' | 'dark';
  style?: StyleProp<ViewStyle>;
};

/** Back circle + centred title + optional right circle, as on every sub-screen. */
export const Header: React.FC<Props> = ({
  title,
  onBack,
  right,
  tone = 'glass',
  style,
}) => (
  <View style={[styles.root, style]}>
    <View style={styles.side}>
      {onBack ? (
        <CircleButton onPress={onBack} tone={tone} accessibilityLabel="Go back">
          <ArrowLeftIcon size={d(34)} />
        </CircleButton>
      ) : null}
    </View>

    {title ? (
      <Text style={[type.screenTitle, styles.title]} numberOfLines={1}>
        {title}
      </Text>
    ) : (
      <View style={styles.flex} />
    )}

    <View style={[styles.side, styles.sideRight]}>{right}</View>
  </View>
);

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: layout.gutter,
    height: d(68),
  },
  side: { width: d(68), alignItems: 'flex-start' },
  sideRight: { alignItems: 'flex-end' },
  flex: { flex: 1 },
  title: {
    flex: 1,
    textAlign: 'center',
    color: colors.textPrimary,
  },
});
