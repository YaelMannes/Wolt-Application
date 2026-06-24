import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "../../styles/theme";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.xl,
        backgroundColor: colors.background
    },
    hero: {
        height: 170,
        borderRadius: radius.xl,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: spacing.lg
    },
    hero_text: {
        color: colors.surface,
        fontSize: 54,
        fontWeight: "900"
    },
    title: {
        fontSize: typography.title,
        fontWeight: "900",
        color: colors.text,
        marginBottom: spacing.sm
    },
    subtitle: {
        color: colors.text_muted,
        lineHeight: 21
    }
});

export default styles;
