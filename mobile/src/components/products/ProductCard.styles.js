import { StyleSheet } from "react-native";
import { colors } from "../../styles/theme";

export default StyleSheet.create({
    card: {
        backgroundColor: "#fff",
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
        color:  colors.primary,
        fontWeight: "bold",
        textTransform: "uppercase",
        marginBottom: 8,
    },
    description: {
        color: "#666",
        fontSize: 14,
        marginBottom: 12,
    },
    dietaryContainer: {
        flexDirection: "row",
        marginBottom: 8,
    },
    dietaryTag: {
        backgroundColor: "#fff3e0",
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
        marginRight: 6,
    },
    dietaryText: {
        fontSize: 10,
        color: "#e65100",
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
        backgroundColor: colors.primary,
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
        padding: 8,
        borderRadius: 20,
        marginLeft: 5,
    },
    actionText: {
        fontSize: 16,
    },
    grayscaleCard: {
        opacity: 0.7,
        backgroundColor: '#f5f5f5',
    },
    grayscaleImage: {
        opacity: 0.6,
    },
    grayscaleContent: {
        opacity: 0.8,
    },
    categoryBadge: {
        alignSelf: "flex-start",
        backgroundColor: "#e1f5fe",
        borderColor: "#b2ebf2",
        borderWidth: 1,
        paddingVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 12,
        marginBottom: 8,
    },
    categoryText: {
        fontSize: 11,
        fontWeight: "600",
        color: colors.primary,
        textTransform: "uppercase",
    },
});