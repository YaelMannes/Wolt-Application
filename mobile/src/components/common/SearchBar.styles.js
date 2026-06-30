import { StyleSheet } from "react-native";
import { radius, spacing } from "../../styles/theme";

export const getDynamicStyles = (themeColors, isDark) => StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: themeColors.surface,
        borderRadius: radius.md,
        height: 55,
        marginHorizontal: spacing.md,
        marginVertical: spacing.sm,
        paddingLeft: spacing.sm,
        borderWidth: 1,
        borderColor: themeColors.border,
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
        backgroundColor: themeColors.primary,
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

export default getDynamicStyles({
    surface: "#ffffff",
    border: "#e6edf2",
    primary: "#00c2e8"
}, false);