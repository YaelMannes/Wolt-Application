import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

export default StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.xl,
    backgroundColor: colors.background,
  },

  form_card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },

  title: {
    fontSize: 24,
    fontWeight: "900",
    color: colors.text,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },

  input_label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: colors.text,
    marginTop: 10,
  },

  selection_container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },

  selection_button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    alignItems: "center",
  },

  selection_button_active: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },

  selection_button_text: {
    color: colors.text,
    fontSize: 14,
  },

  selection_button_text_active: {
    color: colors.primary,
    fontWeight: "700",
  },

  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },

  col: {
    flex: 1,
  },

  error: {
    color: colors.danger,
    fontWeight: "700",
    marginVertical: spacing.sm,
    textAlign: 'center',
  },

  image_box: {
    alignItems: "center",
    marginBottom: spacing.lg,
  },

  image: {
    width: 104,
    height: 104,
    borderRadius: 52,
    marginBottom: spacing.sm,
    borderWidth: 3,
    borderColor: colors.primary,
  },

  empty_image: {
    width: 104,
    height: 104,
    borderRadius: 52,
    marginBottom: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },

  empty_image_text: {
    color: colors.primary,
    fontSize: 42,
    fontWeight: "800",
  },

  phone_row: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    marginBottom: 16,
  },

  prefix_button: {
    width: 95,
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },

  modal_overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
    justifyContent: "center",
    alignItems: "center",
  },

  prefix_modal: {
    width: 180,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
  },

  time_modal: {
    width: 250,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'center',
    height: 200,
  },

  prefix_option: {
    paddingVertical: spacing.sm,
    alignItems: "center",
  },

  prefix_option_text: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },

  location_row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },

  location_box: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 8,
    backgroundColor: colors.surface,
    height: 52,
  },

  location_input: {
    flex: 1,
    borderWidth: 0,
    height: '100%',
  },

  inline_arrows: {
    flexDirection: "column",
    marginLeft: 5,
  },

  inline_arrow_text: {
    fontSize: 10,
    color: colors.text,
  },
  dietary_button_active: {
    borderColor: '#FF8C00',
    backgroundColor: '#FF8C0020',
  },
  dietary_button_text_active: {
    color: '#FF8C00',
    fontWeight: "700",
  },
});