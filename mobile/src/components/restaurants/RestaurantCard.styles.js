import { StyleSheet } from "react-native";
import { colors, radius, spacing, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        marginBottom: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: "hidden",
        ...shadows.card
    },
    image_placeholder: {
        height: 118,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center"
    },
    image_text: {
        color: colors.surface,
        fontSize: 38,
        fontWeight: "900"
    },
    content: {
        padding: spacing.lg
    },
    title: {
        fontSize: 19,
        fontWeight: "900",
        color: colors.text,
        marginBottom: spacing.xs
    },
    description: {
        color: colors.text_muted,
        fontSize: 14,
        marginBottom: spacing.xs
    },
    address: {
        color: colors.text,
        fontSize: 14,
        fontWeight: "600"
    }
});

export default styles;
