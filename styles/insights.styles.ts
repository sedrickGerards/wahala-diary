import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, fontSize } from './theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    paddingBottom: spacing.sm,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(247, 247, 247, 0.8)',
  },
  backBtn: {
    width: 48,
    height: 48,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: fontSize.xxl,
    color: colors.slate900,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  calendarBtn: {
    width: 48,
    height: 48,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  calendarIcon: {
    fontSize: fontSize.xl,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(93, 111, 82, 0.1)',
    gap: spacing.xxxl,
  },
  tab: {
    paddingBottom: spacing.md,
    paddingTop: spacing.lg,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    paddingBottom: spacing.md,
    paddingTop: spacing.lg,
    borderBottomWidth: 3,
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.slate500,
  },
  tabTextActive: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.primary,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.white,
    padding: spacing.xl,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(93, 111, 82, 0.1)',
    marginBottom: spacing.xxl,
  },
  cardLabel: {
    color: colors.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  cardTitle: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
  },
  trendBadge: {
    backgroundColor: colors.greenLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  trendText: {
    color: colors.green600,
    fontSize: fontSize.sm,
    fontWeight: 'bold',
  },
  chartPlaceholder: {
    height: 128,
    backgroundColor: 'rgba(93, 111, 82, 0.05)',
    borderRadius: borderRadius.sm,
    marginTop: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartText: {
    color: colors.slate400,
    fontSize: fontSize.base,
  },
  chartLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    paddingHorizontal: 4,
  },
  chartLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.slate400,
  },
  section: {
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  sectionWithPadding: {
    gap: spacing.md,
    marginBottom: spacing.xxl,
    paddingBottom: 96,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    paddingHorizontal: 4,
  },
  emotionGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  emotionCard: {
    flex: 1,
    gap: spacing.sm,
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(93, 111, 82, 0.05)',
  },
  emotionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  emotionIcon: {
    fontSize: fontSize.xl,
  },
  emotionName: {
    fontWeight: 'bold',
    fontSize: fontSize.base,
  },
  progressBar: {
    width: '100%',
    backgroundColor: colors.slate100,
    height: 6,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
  },
  emotionCount: {
    fontSize: fontSize.sm,
    color: colors.slate500,
    fontWeight: '500',
  },
  triggerList: {
    gap: spacing.sm,
  },
  triggerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(93, 111, 82, 0.05)',
  },
  triggerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  triggerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(93, 111, 82, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  triggerName: {
    fontWeight: 'bold',
    fontSize: fontSize.base,
  },
  triggerLink: {
    fontSize: fontSize.sm,
    color: colors.slate500,
  },
  triggerPercent: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.slate500,
  },
  nav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(93, 111, 82, 0.1)',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    paddingTop: spacing.md,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  navItemActive: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  navIcon: {
    fontSize: fontSize.xxl,
    opacity: 0.4,
  },
  navIconActive: {
    fontSize: fontSize.xxl,
  },
  navLabel: {
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  navLabelActive: {
    fontSize: fontSize.xs,
    fontWeight: 'bold',
  },
});
