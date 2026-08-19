import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { SearchIcon, MicIcon } from '../icons';
import { colors } from '../theme/colors';
import { d, layout } from '../theme/metrics';
import { type } from '../theme/typography';
import { PressableScale } from './PressableScale';

type Props = {
  value: string;
  onChangeText: (v: string) => void;
  onMicPress?: () => void;
};

export const SearchBar: React.FC<Props> = ({
  value,
  onChangeText,
  onMicPress,
}) => (
  <View style={styles.root}>
    <SearchIcon size={d(36)} />
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder="Search"
      placeholderTextColor={colors.placeholder}
      style={[type.searchPlaceholder, styles.input]}
      returnKeyType="search"
      selectionColor={colors.teal}
      accessibilityLabel="Search movies"
    />
    <PressableScale
      onPress={onMicPress}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Voice search"
    >
      <MicIcon size={d(36)} />
    </PressableScale>
  </View>
);

const styles = StyleSheet.create({
  root: {
    marginHorizontal: layout.gutter,
    height: d(55),
    borderRadius: d(18),
    backgroundColor: colors.searchFill,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: d(20),
  },
  input: {
    flex: 1,
    marginLeft: d(14),
    paddingVertical: 0,
    color: colors.white,
  },
});
