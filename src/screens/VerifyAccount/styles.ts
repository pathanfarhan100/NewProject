import { StyleSheet } from 'react-native';
import { colors } from '@theme/colors';
import { fonts, fontSizes } from '@theme/fonts';
import { spacing } from '@theme/spacing';

export const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    padding: spacing.lg,
    paddingTop: spacing.xxl,
    backgroundColor: colors.background,
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    ...fonts.bold,
    fontSize: fontSizes.xl,
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...fonts.regular,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    lineHeight: 20,
    textAlign: 'center',
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: spacing.xxl,
  },
  successText: {
    fontSize: 40,
    color: colors.white,
    ...fonts.bold,
  },
});
