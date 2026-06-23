import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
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
        color: colors.text_muted,
        fontSize: typography.body,
        marginBottom: spacing.xl
    },
    image_box: {
        alignItems: "center",
        marginBottom: spacing.lg
    },
    image: {
        width: 104,
        height: 104,
        borderRadius: 52,
        marginBottom: spacing.sm,
        borderWidth: 3,
        borderColor: colors.primary
    },
    empty_image: {
        width: 104,
        height: 104,
        borderRadius: 52,
        marginBottom: spacing.sm,
        backgroundColor: colors.surface,
        borderWidth: 2,
        borderColor: colors.primary,
        borderStyle: "dashed",
        alignItems: "center",
        justifyContent: "center"
    },
    empty_image_text: {
        color: colors.primary,
        fontSize: 42,
        fontWeight: "800"
    },
    form_card: {
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.card
    },
    helper_text: {
        color: colors.text_muted,
        fontSize: typography.small,
        marginBottom: spacing.xs
    },
    error: {
        color: colors.danger,
        fontWeight: "700",
        marginVertical: spacing.sm
    }
});

export default styles;
