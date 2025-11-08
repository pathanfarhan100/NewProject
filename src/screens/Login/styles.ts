import { colors } from '@theme/colors';
import { fonts, fontSizes } from '@theme/fonts';
import { spacing } from '@theme/spacing';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.lg,
    paddingTop: spacing.xxl,
  },
  formContainer: {
    flex: 1,
  },
  title: {
    ...fonts.bold,
    fontSize: fontSizes.xl,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...fonts.regular,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    lineHeight: 20,
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: spacing.lg,
  },
  forgotPasswordText: {
    ...fonts.medium,
    fontSize: fontSizes.sm,
    color: colors.primary,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  signupText: {
    ...fonts.regular,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  signupLink: {
    ...fonts.semiBold,
    fontSize: fontSizes.sm,
    color: colors.primary,
  },
});
