import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

export default StyleSheet.create({
  cardWrapper: {
    backgroundColor: "#fff",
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
    color: "#333",
    marginBottom: 4,
  },
  cuisineBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#e1f5fe",
    borderColor: "#b2ebf2",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 8,
  },
  cuisineText: {
    fontSize: 11,
    fontWeight: "700",
    color:  colors.primary,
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
    backgroundColor: "#fff4e5",
    borderColor: "#ffd8a8",
    borderWidth: 1,
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  tagText: {
    fontSize: 11,
    color: "#e67e22",
    fontWeight: "600",
  },
  metaText: {
    fontSize: 13,
    color: "#666",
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