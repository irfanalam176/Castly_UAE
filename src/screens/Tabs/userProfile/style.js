import { colors } from '../../../utils/colors';

const { StyleSheet } = require('react-native');

export const styles = StyleSheet.create({
  body: { backgroundColor: colors.lightBlue_5 },
  content: {
    // flex: 1,
    marginTop: 12,
    paddingHorizontal: 20,
  },
  optionsContainer: {
    marginTop: 16,
    gap: 5,
  },
  logoutContainer: {
    marginTop: 20,
    marginBottom: 40,
  },

  description: {
    backgroundColor: colors.lightBlue_5,
    padding: 16,
    borderRadius: 12,
  },
  bagesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  measurmentBadge: {
    backgroundColor: colors.lightBlue_5,
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    flex: 1,
  },
  bankDetailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.lightBlue_5,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    elevation: 2,
    marginRight: 12,
  },
  check: {
    width: 25,
    height: 25,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.lightGreen_1,
  },
  cardHeader: {
    flexDirection: 'row',
  },

  photosContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addBtn: {
    height: 65,
    width: 65,
    backgroundColor: colors.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    height: 65,
    width: 65,
    marginRight: 8,
  },
  img: {
    borderRadius: 12,
  },
  divider: {
    backgroundColor: colors.green_4,
    height: 1,
    marginVertical: 12,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
