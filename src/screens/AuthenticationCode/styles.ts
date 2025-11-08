import { colors } from '@theme/colors';
import { fonts, fontSizes } from '@theme/fonts';
import { spacing } from '@theme/spacing';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    padding: spacing.lg,
    paddingTop: spacing.xxl,
    backgroundColor: colors.background,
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
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    textAlign: 'center',
    ...fonts.bold,
    fontSize: fontSizes.xl,
    color: colors.text,
    backgroundColor: colors.lightGray,
  },
  resendContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  resendText: {
    ...fonts.medium,
    fontSize: fontSizes.sm,
    color: colors.primary,
  },
  wrongEmailText: {
    ...fonts.regular,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  resendLink: {
    ...fonts.semiBold,
    fontSize: fontSizes.sm,
    color: colors.primary,
  },
});
