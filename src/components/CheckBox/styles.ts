import { colors } from '@theme/colors';
import { fonts, fontSizes } from '@theme/fonts';
import { spacing } from '@theme/spacing';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkmark: {
    color: colors.white,
    fontSize: fontSizes.sm,
    ...fonts.bold,
  },
  label: {
    ...fonts.regular,
    fontSize: fontSizes.sm,
    color: colors.text,
    flex: 1,
  },
  errorText: {
    ...fonts.regular,
    fontSize: fontSizes.xs,
    color: colors.error,
    marginTop: spacing.xs,
    marginLeft: 28,
  },
});
