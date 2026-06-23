import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.xl,
        justifyContent: "center",
        backgroundColor: colors.background
    },
    hero: {
        marginBottom: spacing.xl
    },
    logo: {
        color: colors.primary,
        fontSize: 42,
        fontWeight: "900",
        marginBottom: spacing.md
    },
    title: {
        fontSize: typography.title,
        fontWeight: "900",
        color: colors.text,
        marginBottom: spacing.xs
    },
    subtitle: {
        fontSize: typography.body,
        color: colors.text_muted,
        lineHeight: 23
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.card
    },
    error: {
        color: colors.danger,
        fontWeight: "700",
        marginVertical: spacing.sm
    }
});

export default styles;
