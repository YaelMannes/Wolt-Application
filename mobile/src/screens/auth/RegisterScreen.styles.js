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
    },

    input_label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6
    },

    selection_container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16
    },

    selection_button: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#ddd",
        backgroundColor: "#fff",
        minWidth: 72,
        alignItems: "center"
    },
    selection_button_active: {
        borderColor: "#00c2e8"
    },

    selection_button_text: {
        fontWeight: "600"
    },

    selection_button_text_active: {
        color: "#00c2e8"
    },

    phone_row: {
        flexDirection: "row",
        gap: 8,
        alignItems: "center"
    },

    phone_prefix_box: {
        width: 110,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        overflow: "hidden"
    },

    phone_number_box: {
        flex: 1
    },

    location_row: {
        flexDirection: "row",
        gap: 8
    },

    location_box: {
        flex: 1
    }
});

export default styles;
