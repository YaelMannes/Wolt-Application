import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    woltRestaurantCard: {
        backgroundColor: "#ffffff",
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
        color: colors.text,
        marginBottom: 8,
    },
    cuisineText: {
        color: "#777",
        fontSize: 16,
        marginBottom: 16,
    },
    tagsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: 16,
    },
    foodTag: {
        backgroundColor: "#e1f5fe",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        marginRight: 8,
        marginBottom: 8,
    },
    tagText: {
        color: colors.primary,
        fontSize: 12,
        fontWeight: "bold",
        textTransform: "uppercase",
    },
    metaInfo: {
        borderTopWidth: 1,
        borderTopColor: "#eee",
        paddingTop: 16,
        marginTop: 8,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    metaText: {
        fontSize: 13,
        color: "#555",
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: "900",
        marginHorizontal: 20,
        marginBottom: 10,
        color: colors.text,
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
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 999,
        paddingHorizontal: 18,
        paddingVertical: 10,
        marginHorizontal: 5,
    },
    dietaryPill: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 999,
        paddingHorizontal: 18,
        paddingVertical: 10,
        marginHorizontal: 5,
    },
    activePill: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    activeDietary: {
        backgroundColor: "#ff9f1c",
        borderColor: "#ff9f1c",
    },
    pillText: {
        fontWeight: "800",
        color: colors.text,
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
        borderColor: colors.primary,
        borderStyle: 'dashed',
        borderRadius: radius.lg,
        backgroundColor: '#e0f7fa',
    },
    plusIcon: {
        fontSize: 24,
        fontWeight: "bold",
        color: colors.primary,
        marginRight: 10,
    },
    addCardText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.primary,
    },
    orangeTag: {
        backgroundColor: '#fff4e5', // רקע כתום
        borderColor: '#ffd8a8',     // גבול כתום
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        marginRight: 8,
        marginBottom: 8,
    },
    orangeTagText: {
        color: '#e67e22',          // טקסט כתום
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
});