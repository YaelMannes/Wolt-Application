import { StyleSheet } from "react-native";
import { colors } from "../../styles/theme";

export const getDynamicStyles = (themeColors, isDark) => StyleSheet.create({
    card: {
        backgroundColor: themeColors.surface,
        borderRadius: 16,
        marginHorizontal: 16,
        marginVertical: 8,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        overflow: "hidden",
    },
    unavailable: {
        opacity: 0.7,
    },
    image: {
        width: "100%",
        height: 150,
    },
    imagePlaceholder: {
        width: "100%",
        height: 150,
        backgroundColor: isDark ? "#2a2a2a" : "#e8e8e8",
        justifyContent: "center",
        alignItems: "center",
    },
    imageText: {
        fontSize: 48,
        fontWeight: "bold",
        color: isDark ? "#555" : "#ccc",
    },
    content: {
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: "900",
        marginBottom: 4,
    },
    category: {
        fontSize: 11,
        color:  themeColors.primary,
        fontWeight: "bold",
        textTransform: "uppercase",
        marginBottom: 8,
    },
    description: {
        color: themeColors.text_muted,
        fontSize: 14,
        marginBottom: 12,
    },
    dietaryContainer: {
        flexDirection: "row",
        marginBottom: 8,
    },
    dietaryTag: {
        backgroundColor: isDark ? "#2a2a2a" : "#fff3e0",
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
        marginRight: 6,
        borderWidth: 1,
        borderColor: themeColors.border,
    },
    dietaryText: {
        fontSize: 10,
        color: isDark ? "#ffb74d" : "#e65100",
        fontWeight: "600",
    },
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    price: {
        fontSize: 17,
        fontWeight: "900",
    },
    addButton: {
        backgroundColor: themeColors.primary,
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
    },
    addButtonText: {
        color: "#fff",
        fontWeight: "bold",
    },
    badge: {
        position: "absolute",
        top: 10,
        left: 10,
        zIndex: 1,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    badgeText: {
        color: "#fff",
        fontSize: 10,
        fontWeight: "bold",
    },
    open: { 
        backgroundColor: "#4caf50"
    },
    closed: {
        backgroundColor: "#f44336"
    },
    actions: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    zIndex: 1,
    },
    actionButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        width: 40,
        height: 40,
        padding: 8,
        borderRadius: 20,
        marginLeft: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionText: {
        fontSize: 16,
    },
    grayscaleCard: {
        opacity: 0.7,
        backgroundColor: isDark ? "#1C1C1E" : "#f5f5f5",
    },
    grayscaleImage: {
        opacity: 0.6,
    },
    grayscaleContent: {
        opacity: 0.8,
    },
    categoryBadge: {
        alignSelf: "flex-start",
        backgroundColor: isDark ? "#1a2f36" : "#e1f5fe",
        borderColor: isDark ? "#2a5a6f" : "#b2ebf2",
        borderWidth: 1,
        paddingVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 12,
        marginBottom: 8,
    },
    categoryText: {
        fontSize: 11,
        fontWeight: "600",
        color: themeColors.primary,
        textTransform: "uppercase",
    },
});

export default getDynamicStyles({
    surface: "#ffffff",
    text: "#16202a",
    text_muted: "#667085",
    primary: "#00c2e8",
    border: "#e6edf2"
});