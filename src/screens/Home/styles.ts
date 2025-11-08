import { colors } from '@theme/colors';
import { fonts, fontSizes } from '@theme/fonts';
import { spacing } from '@theme/spacing';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    paddingTop: spacing.xxl,
  },
  welcomeText: {
    ...fonts.bold,
    fontSize: fontSizes.xxl,
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  userText: {
    ...fonts.semiBold,
    fontSize: fontSizes.lg,
    color: colors.text,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  emailText: {
    ...fonts.regular,
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    ...fonts.bold,
    fontSize: fontSizes.lg,
    color: colors.text,
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    ...fonts.medium,
    fontSize: fontSizes.md,
    color: colors.textSecondary,
  },
  infoValue: {
    ...fonts.regular,
    fontSize: fontSizes.md,
    color: colors.text,
  },
});
