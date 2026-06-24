import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f9f9f9",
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
        color: "#333",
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
        color: "#009de0",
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
        fontWeight: "700",
        marginHorizontal: 20,
        marginBottom: 10,
        color: "#333",
    }
});
