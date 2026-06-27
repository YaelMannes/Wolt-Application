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
    marginBottom: spacing.xl,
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

  image_box: {
    alignItems: "center",
    marginBottom: spacing.lg,
  },

  empty_image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: colors.primary,
  },

  empty_image_text: {
    color: colors.primary,
    fontSize: 40,
    fontWeight: "800",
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
    backgroundColor: colors.primary + '20', // שקיפות קלה לצבע הראשי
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

  switch_row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 20,
  },

  button_container: {
    marginTop: spacing.md,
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