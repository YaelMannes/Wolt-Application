import { StyleSheet } from "react-native";
import { radius, spacing, typography, shadows } from "../../styles/theme";

const getDynamicStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.xl,
        backgroundColor: colors.background,
        justifyContent: "center"
    },

    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.card
    },

    image: {
        width: 112,
        height: 112,
        borderRadius: 56,
        alignSelf: "center",
        marginBottom: spacing.md,
        borderWidth: 4,
        borderColor: colors.primary
    },

    title: {
        fontSize: typography.title,
        fontWeight: "900",
        color: colors.text,
        textAlign: "center",
        marginBottom: spacing.sm
    },

    section_title: {
        fontSize: typography.body,
        fontWeight: "800",
        color: colors.text,
        marginBottom: spacing.md
    },

    info_row: {
        backgroundColor: colors.background,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: spacing.sm
    },

    label: {
        color: colors.text_muted,
        fontSize: typography.small,
        fontWeight: "700",
        marginBottom: 4
    },

    value: {
        color: colors.text,
        fontSize: typography.body,
        fontWeight: "800"
    },

    logout_box: {
        marginTop: spacing.md
    },

    content_container: {
    paddingBottom: 120
    },
    content_container: {
        flexGrow: 1,
        paddingBottom: 120
    }
});

export default getDynamicStyles;