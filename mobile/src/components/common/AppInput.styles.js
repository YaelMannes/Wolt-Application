import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../styles/theme";

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.md,
        paddingVertical: 13,
        paddingHorizontal: spacing.lg,
        marginVertical: spacing.sm,
        backgroundColor: colors.surface,
        color: colors.text,
        fontSize: 16
    }
});

export default styles;
