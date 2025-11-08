import { colors } from '@theme/colors';
import { fonts, fontSizes } from '@theme/fonts';
import { spacing } from '@theme/spacing';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    ...fonts.medium,
    fontSize: fontSizes.sm,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightGray,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    ...fonts.regular,
    fontSize: fontSizes.md,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    ...fonts.regular,
    fontSize: fontSizes.xs,
    color: colors.error,
    marginTop: spacing.xs,
  },
  eyeIcon: {
    paddingHorizontal: spacing.md,
  },
  eyeText: {
    fontSize: fontSizes.lg,
  },
});
