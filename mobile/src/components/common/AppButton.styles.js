import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 15,
        paddingHorizontal: spacing.lg,
        borderRadius: radius.md,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: spacing.sm,
        minHeight: 50
    },
    secondary_button: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border
    },
    disabled_button: {
        opacity: 0.55
    },
    text: {
        color: colors.surface,
        fontWeight: "800",
        fontSize: 16
    },
    secondary_text: {
        color: colors.text
    },
    disabled_text: {
        color: colors.text_muted
    }
});

export default styles;
