import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.xl,
        backgroundColor: colors.background
    },
    header: {
        marginBottom: spacing.lg
    },
    title: {
        fontSize: typography.title,
        fontWeight: "900",
        color: colors.text
    },
    subtitle: {
        color: colors.text_muted,
        marginTop: spacing.xs,
        fontSize: typography.body
    },
    empty_card: {
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.card
    },
    empty_title: {
        fontSize: typography.subtitle,
        fontWeight: "900",
        color: colors.text,
        marginBottom: spacing.sm
    },
    empty_text: {
        color: colors.text_muted,
        lineHeight: 21
    }
});

export default styles;
