import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

export const getDynamicStyles = (themeColors, isDark) => StyleSheet.create({
  cardWrapper: {
    backgroundColor: themeColors.surface,
    borderRadius: 16,
    marginBottom: 15,
    marginHorizontal: 10,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  closedCard: {
    opacity: 0.6,
  },
  grayscaleCard: {
    opacity: 0.7,
    backgroundColor: isDark ? "#1C1C1E" : "#f5f5f5",
  },
  image: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },
  content: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: "900",
    color: themeColors.text,
    marginBottom: 4,
  },
  cuisineBadge: {
    alignSelf: "flex-start",
    backgroundColor: isDark ? "#1a2f36" : "#e1f5fe",
    borderColor: isDark ? "#2a5a6f" : "#b2ebf2",
    borderWidth: 1,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 8,
  },
  cuisineText: {
    fontSize: 11,
    fontWeight: "700",
    color: themeColors.primary,
    textTransform: "uppercase",
  },
  rating: {
    color: "#FFD700",
    fontSize: 16,
    marginVertical: 4,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 10,
  },
  tag: {
    backgroundColor: isDark ? "#2a2215" : "#fff4e5",
    borderColor: isDark ? "#5a4a35" : "#ffd8a8",
    borderWidth: 1,
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  tagText: {
    fontSize: 11,
    color: isDark ? "#ffb84d" : "#e67e22",
    fontWeight: "600",
  },
  metaText: {
    fontSize: 13,
    color: themeColors.text_muted,
    marginTop: 2,
  },
  statusBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    zIndex: 10,
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 10,
  },
  actions: {
    position: "absolute",
    top: 10,
    right: 10,
    flexDirection: "row",
    gap: 8,
    zIndex: 10,
  },
  actionButton: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    width: 40,
    height: 40,
    padding: 8,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  actionText: {
    fontSize: 18,
  },
  grayscaleImage: {
    opacity: 0.5,
  },
  grayscaleContent: {
    opacity: 0.6,
  },
});

export default getDynamicStyles({
  surface: "#ffffff",
  text: "#16202a",
  text_muted: "#667085",
  primary: "#00c2e8",
  border: "#e6edf2"
});