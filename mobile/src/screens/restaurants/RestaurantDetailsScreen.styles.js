import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

export const getDynamicStyles = (themeColors, isDark) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: themeColors.background,
    },
    woltRestaurantCard: {
        backgroundColor: themeColors.surface,
        borderRadius: 16,
        overflow: "hidden",
        margin: 16,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    cardImageContainer: {
        width: "100%",
        height: 200,
    },
    cardImage: {
        width: "100%",
        height: "100%",
    },
    cardDetails: {
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "800",
        color: themeColors.text,
        marginBottom: 8,
    },
    cuisineText: {
        color: isDark ? "#b8b8b8" : "#777",
        fontSize: 16,
        marginBottom: 16,
    },
    tagsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: 16,
    },
    foodTag: {
        backgroundColor: isDark ? "#1a2f36" : "#e1f5fe",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: isDark ? "#2a5a6f" : "#b2ebf2",
    },
    tagText: {
        color: themeColors.primary,
        fontSize: 12,
        fontWeight: "bold",
        textTransform: "uppercase",
    },
    metaInfo: {
        borderTopWidth: 1,
        borderTopColor: isDark ? "#333333" : "#eee",
        paddingTop: 16,
        marginTop: 8,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    metaText: {
        fontSize: 13,
        color: themeColors.text_muted,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: "900",
        marginHorizontal: 20,
        marginBottom: 10,
        color: themeColors.text,
    },
    filterSection: {
        marginTop: 20,
        marginBottom: 10,
    },
    categoryRow: {
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    dietaryRow: {
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    categoryPill: {
        backgroundColor: themeColors.surface,
        borderWidth: 1,
        borderColor: themeColors.border,
        borderRadius: 999,
        paddingHorizontal: 18,
        paddingVertical: 10,
        marginHorizontal: 5,
    },
    dietaryPill: {
        backgroundColor: themeColors.surface,
        borderWidth: 1,
        borderColor: themeColors.border,
        borderRadius: 999,
        paddingHorizontal: 18,
        paddingVertical: 10,
        marginHorizontal: 5,
    },
    activePill: {
        backgroundColor: themeColors.primary,
        borderColor: themeColors.primary,
    },
    activeDietary: {
        backgroundColor: "#ff9f1c",
        borderColor: "#ff9f1c",
    },
    pillText: {
        fontWeight: "800",
        color: themeColors.text,
    },
    activePillText: {
        color: "#ffffff",
        fontWeight: "bold",
    },
    addCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
        marginVertical: 10,
        padding: 20,
        borderWidth: 2,
        borderColor: themeColors.primary,
        borderStyle: 'dashed',
        borderRadius: radius.lg,
        backgroundColor: isDark ? 'rgba(0, 194, 232, 0.1)' : '#e0f7fa',
    },
    plusIcon: {
        fontSize: 24,
        fontWeight: "bold",
        color: themeColors.primary,
        marginRight: 10,
    },
    addCardText: {
        fontSize: 16,
        fontWeight: "bold",
        color: themeColors.primary,
    },
    orangeTag: {
        backgroundColor: isDark ? "#2a2215" : '#fff4e5',
        borderColor: isDark ? "#5a4a35" : '#ffd8a8',
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        marginRight: 8,
        marginBottom: 8,
    },
    orangeTagText: {
        color: isDark ? '#ffb84d' : '#e67e22',
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
});

export default getDynamicStyles({
  surface: "#ffffff",
  text: "#16202a",
  text_muted: "#667085",
  primary: "#00c2e8",
  background: "#f6f8fb",
  border: "#e6edf2"
});