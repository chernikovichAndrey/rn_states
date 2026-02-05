import { StyleSheet } from 'react-native';
import { colors } from '@/core';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: colors.white,
    borderRadius: 8,
    ...colors.shadow,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.mainText,
    flex: 1,
    flexShrink: 1,
    letterSpacing: 0.5,
  },
  closeButton: {
    padding: 8,
    borderRadius: 20,
  },
  closeText: {
    fontSize: 24,
    color: colors.secondText,
  },
  content: {
    flex: 1,
    marginTop: 8,
    borderRadius: 8,
  },
  section: {
    marginTop: 8,
    marginHorizontal: 8,
    padding: 12,
    backgroundColor: colors.white,
    borderRadius: 12,
    ...colors.shadow,
  },
  label: {
    fontSize: 14,
    color: colors.secondText,
    marginBottom: 4,
    fontWeight: '500',
  },
  value: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.mainText,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.mainText,
    marginBottom: 12,
  },
  loadingContainer: {
    padding: 32,
    alignItems: 'center',
  },
  matchIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 16,
  },
});
