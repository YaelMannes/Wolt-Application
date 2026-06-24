import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

export default StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.surface,
        borderRadius: radius.md,
        height: 55,
        marginHorizontal: spacing.md,
        marginVertical: spacing.sm,
        paddingLeft: spacing.sm,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    inputField: {
        flex: 1,
        borderWidth: 0,
        marginVertical: 0,
        backgroundColor: 'transparent',
    },
    searchButton: {
        backgroundColor: colors.primary,
        borderRadius: radius.md,
        height: '100%',
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: "#ffffff",
        fontWeight: "900",
        fontSize: 14,
    }
});