import { StyleSheet } from "react-native";
import { colors, radius, spacing, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        padding: spacing.lg,
        borderRadius: radius.lg,
        marginBottom: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        ...shadows.card
    },
    details: {
        flex: 1,
        paddingRight: spacing.md
    },
    title: {
        fontSize: 17,
        fontWeight: "800",
        color: colors.text,
        marginBottom: spacing.xs
    },
    description: {
        fontSize: 14,
        lineHeight: 20,
        color: colors.text_muted
    },
    price: {
        fontSize: 16,
        fontWeight: "800",
        color: colors.text
    }
});

export default styles;
