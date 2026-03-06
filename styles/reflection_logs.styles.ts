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
    backgroundColor: '#f7f7f7',
    padding: spacing.lg,
    paddingBottom: spacing.sm,
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(93, 111, 82, 0.1)',
  },
  menuBtn: {
    width: 48,
    height: 48,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  menuIcon: {
    fontSize: fontSize.xxl,
    color: colors.primary,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  searchBtn: {
    width: 48,
    height: 48,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  searchIcon: {
    fontSize: fontSize.xl,
  },
  tabs: {
    backgroundColor: '#f7f7f7',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(93, 111, 82, 0.1)',
    paddingHorizontal: spacing.lg,
    gap: spacing.xxxl,
  },
  tab: {
    paddingBottom: 13,
    paddingTop: spacing.lg,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    paddingBottom: 13,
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
    paddingBottom: 80,
  },
  streakCard: {
    backgroundColor: 'rgba(93, 111, 82, 0.1)',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: spacing.lg,
  },
  streakLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  streakValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.slate900,
  },
  streakDays: {
    flexDirection: 'row',
    marginLeft: -8,
  },
  streakDay: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  streakDayText: {
    color: colors.white,
    fontSize: fontSize.xs,
  },
  logList: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(93, 111, 82, 0.05)',
  },
  logItem: {
    flexDirection: 'row',
    gap: spacing.lg,
    backgroundColor: '#f7f7f7',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(93, 111, 82, 0.05)',
  },
  logLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.lg,
    flex: 1,
  },
  logIcon: {
    backgroundColor: 'rgba(93, 111, 82, 0.2)',
    width: 48,
    height: 48,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logEmoji: {
    fontSize: fontSize.xxl,
  },
  logContent: {
    flex: 1,
    justifyContent: 'center',
  },
  logDate: {
    fontSize: fontSize.md,
    fontWeight: '600',
    marginBottom: 4,
  },
  logIntensity: {
    color: colors.primary,
    fontSize: fontSize.sm,
    fontWeight: '500',
    marginBottom: 4,
  },
  logText: {
    color: colors.slate500,
    fontSize: fontSize.base,
    lineHeight: 20,
  },
  logRight: {
    alignItems: 'flex-end',
  },
  logScore: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.slate900,
  },
  logScoreLabel: {
    fontSize: fontSize.xs,
    color: colors.slate400,
    textTransform: 'uppercase',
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
    backgroundColor: '#f7f7f7',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    paddingTop: spacing.sm,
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
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  navLabelActive: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
  },
});
