import { StyleSheet } from "react-native";
import { radius, spacing, typography, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.xl,
        backgroundColor: colors.background
    },
    title: {
        fontSize: typography.title,
        fontWeight: "900",
        marginBottom: spacing.lg
    },
    card: {
        borderRadius: radius.xl,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.card
    },
    card_title: {
        fontSize: typography.subtitle,
        fontWeight: "900",
        marginBottom: spacing.sm
    },
    card_text: {
        lineHeight: 21
    }
});

export default styles;
