import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.xl,
        backgroundColor: colors.background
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
        marginBottom: spacing.lg
    },
    summary_card: {
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        padding: spacing.lg,
        marginBottom: spacing.lg,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.card
    },
    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: colors.border
    },
    item_name: {
        fontSize: typography.body,
        color: colors.text,
        fontWeight: "700"
    },
    item_price: {
        fontSize: typography.body,
        color: colors.text,
        fontWeight: "800"
    },
    total_box: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: spacing.lg
    },
    total_text: {
        fontSize: typography.subtitle,
        fontWeight: "900",
        color: colors.text
    },
    total_price: {
        fontSize: typography.subtitle,
        fontWeight: "900",
        color: colors.primary_dark
    }
});

export default styles;
