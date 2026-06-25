import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.xl,
        backgroundColor: colors.background,
        paddingTop: 20
    },
    header_card: {
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.card,
        marginTop: 20
    },
    greeting: {
        color: colors.primary_dark,
        fontWeight: "900",
        marginBottom: spacing.sm,
        fontSize: typography.body
    },
    title: {
        fontSize: typography.title,
        fontWeight: "900",
        color: colors.text,
        marginBottom: spacing.md
    },
    section: {
        marginTop: spacing.xl
    },
    section_title: {
        fontSize: typography.subtitle,
        fontWeight: "900",
        color: colors.text,
        marginBottom: spacing.md
    },
    todo_text: {
        color: colors.text_muted,
        lineHeight: 21
    }
});

export default styles;
