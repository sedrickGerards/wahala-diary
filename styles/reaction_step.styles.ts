import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, fontSize } from './theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.xxl,
    paddingBottom: spacing.sm,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  backIcon: {
    fontSize: fontSize.xxl,
    color: colors.slate700,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  spacer: {
    width: 40,
  },
  progress: {
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: spacing.sm,
  },
  progressLabel: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: '#5E7153',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  progressPercent: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: colors.slate500,
  },
  progressBar: {
    height: 6,
    width: '100%',
    backgroundColor: colors.warmCream,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '30%',
    backgroundColor: '#5E7153',
    borderRadius: borderRadius.full,
  },
  main: {
    flex: 1,
    paddingHorizontal: spacing.xxl,
    paddingBottom: 48,
  },
  titleSection: {
    marginTop: spacing.lg,
    marginBottom: spacing.xxxl,
  },
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    lineHeight: 36,
    color: colors.slate900,
  },
  description: {
    marginTop: spacing.sm,
    color: colors.slate500,
    fontWeight: '500',
  },
  emotionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
  emotionBtn: {
    width: '47%',
    aspectRatio: 1,
    borderRadius: spacing.lg,
    backgroundColor: 'rgba(147, 197, 253, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  emotionBtnSelected: {
    backgroundColor: 'rgba(94, 113, 83, 0.1)',
    borderColor: '#5E7153',
    borderWidth: 2,
  },
  emotionIcon: {
    fontSize: fontSize.xxxl,
  },
  emotionText: {
    fontWeight: '600',
    color: colors.slate700,
  },
  emotionTextSelected: {
    fontWeight: 'bold',
    color: '#5E7153',
  },
  checkIcon: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    color: '#5E7153',
    fontSize: spacing.lg,
  },
  refinementSection: {
    marginTop: spacing.xxxl,
    gap: spacing.lg,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.warmCream,
  },
  dividerText: {
    fontSize: fontSize.xs,
    fontWeight: 'bold',
    color: colors.slate400,
    textTransform: 'uppercase',
    letterSpacing: 2,
    paddingHorizontal: spacing.sm,
  },
  refinementOptions: {
    gap: spacing.md,
  },
  refinementBtn: {
    width: '100%',
    padding: spacing.xl,
    backgroundColor: 'rgba(232, 220, 196, 0.3)',
    borderRadius: spacing.lg,
    borderWidth: 1,
    borderColor: colors.warmCream,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  refinementLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  dot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: 4,
    backgroundColor: 'rgba(94, 113, 83, 0.4)',
  },
  refinementText: {
    fontSize: fontSize.lg,
    fontWeight: '500',
    color: '#1e293b',
  },
  chevron: {
    fontSize: fontSize.xxl,
    color: colors.slate400,
  },
  footer: {
    padding: spacing.xxl,
    backgroundColor: 'rgba(249, 247, 242, 0.8)',
  },
  continueBtn: {
    width: '100%',
    paddingVertical: spacing.lg,
    backgroundColor: '#5E7153',
    borderRadius: spacing.lg,
    shadowColor: '#5E7153',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  continueText: {
    color: colors.white,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
