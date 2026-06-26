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
    },

    phone_input_box: {
        flex: 1
    },

    prefix_button: {
        width: 95,
        height: 52,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.background,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: spacing.sm
    },

    prefix_button_text: {
        color: colors.text,
        fontWeight: "700"
    },

    modal_overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.35)",
        justifyContent: "center",
        alignItems: "center"
    },

    prefix_modal: {
        width: 180,
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        padding: spacing.sm
    },

    prefix_option: {
        paddingVertical: spacing.sm,
        alignItems: "center"
    },

    prefix_option_text: {
        color: colors.text,
        fontSize: typography.body,
        fontWeight: "700"
    },

inline_arrows: {
    position: "absolute",
    right: 14,
    top: 13,
    gap: 3
},

inline_arrow_text: {
    color: colors.text_muted,
    fontSize: 16,
    fontWeight: "900"
}

});

export default styles;
