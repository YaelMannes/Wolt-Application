import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

export const getDynamicStyles = (themeColors, isDark) => StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.xl,
    backgroundColor: themeColors.background,
  },

  form_card: {
    backgroundColor: themeColors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: themeColors.border,
    marginBottom: spacing.xl,
  },

  title: {
    fontSize: 24,
    fontWeight: "900",
    color: themeColors.text,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },

  input_label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: themeColors.text,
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
    backgroundColor: themeColors.surface,
    borderWidth: 2,
    borderColor: themeColors.primary,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: themeColors.primary,
  },

  empty_image_text: {
    color: themeColors.primary,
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
    borderColor: isDark ? "#444" : "#ddd",
    backgroundColor: isDark ? "#2a2a2a" : "#fff",
    alignItems: "center",
  },

  selection_button_active: {
    borderColor: themeColors.primary,
    backgroundColor: isDark ? `${themeColors.primary}30` : `${themeColors.primary}20`,
  },

  selection_button_text: {
    color: themeColors.text,
    fontSize: 14,
  },

  selection_button_text_active: {
    color: themeColors.primary,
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
    color: themeColors.danger,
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
    backgroundColor: isDark ? '#FF8C0030' : '#FF8C0020',
  },
  dietary_button_text_active: {
    color: '#FF8C00',
    fontWeight: "700",
  },
});

export default getDynamicStyles({
  surface: "#ffffff",
  text: "#16202a",
  text_muted: "#667085",
  primary: "#00c2e8",
  background: "#f6f8fb",
  border: "#e6edf2",
  danger: "#f44336"
});