import { StyleSheet } from "react-native";

export default StyleSheet.create({
    /* Wrapper */
    cardWrapper: {
        position: "relative",
        width: "100%",
        borderRadius: 16,
        backgroundColor: "#fff",
        overflow: "hidden",

        // shadow (תחליף ל-box-shadow)
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,

        marginBottom: 15
    },

    /* Closed effect (grayscale substitute) */
    closedWrapper: {
        opacity: 0.75
    },

    /* Image */
    image: {
        width: "100%",
        height: 180,
        resizeMode: "cover"
    },

    imagePlaceholder: {
        width: "100%",
        height: 180,
        backgroundColor: "#eee",
        alignItems: "center",
        justifyContent: "center"
    },

    imageText: {
        fontSize: 28,
        fontWeight: "bold"
    },

    /* Content */
    content: {
        padding: 15,
        flexGrow: 1
    },

    grayscaleContent: {
        opacity: 0.8
    },

    title: {
        fontSize: 18,
        fontWeight: "900",
        marginBottom: 6
    },

    cuisineBadge: {
        alignSelf: "flex-start",
        backgroundColor: "#e8f5e9",
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 12,
        marginBottom: 8
    },

    cuisineText: {
        fontSize: 11,
        fontWeight: "700",
        textTransform: "uppercase"
    },

    rating: {
        color: "#FFD700",
        fontSize: 16,
        marginVertical: 6
    },

    tags: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: 10
    },

    tag: {
        backgroundColor: "#fff4e5",
        borderColor: "#ffd8a8",
        borderWidth: 1,
        paddingVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 12,
        margin: 2
    },

    tagText: {
        fontSize: 11,
        color: "#e67e22",
        fontWeight: "600"
    },

    metaText: {
        fontSize: 13,
        color: "#666",
        marginTop: 4
    },

    /* Status badge */
    statusBadge: {
        position: "absolute",
        top: 10,
        left: 10,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        zIndex: 10
    },

    statusText: {
        color: "#fff",
        fontSize: 10,
        fontWeight: "bold"
    },

    /* Action buttons */
    actions: {
        position: "absolute",
        top: 10,
        right: 10,
        flexDirection: "row",
        gap: 8,
        zIndex: 20
    },

    actionBtn: {
        fontSize: 18
    },
    
    closedCard: {
      opacity: 0.5,
    },

  actions: {
      position: "absolute",
      top: 10,
      right: 10,
      flexDirection: "row",
      gap: 10,
      zIndex: 10,
  },

  actionText: {
      fontSize: 18,
  },

  statusBadge: {
      position: "absolute",
      top: 10,
      left: 10,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 10,
      zIndex: 10,
  },

  statusText: {
      color: "white",
      fontWeight: "bold",
      fontSize: 10,
  }
});