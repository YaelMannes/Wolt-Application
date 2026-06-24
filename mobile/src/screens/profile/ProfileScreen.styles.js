import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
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
        width: 96,
        height: 96,
        borderRadius: 48,
        alignSelf: "center",
        marginBottom: spacing.lg,
        borderWidth: 3,
        borderColor: colors.primary
    },
    title: {
        fontSize: typography.title,
        fontWeight: "900",
        color: colors.text,
        marginBottom: spacing.lg,
        textAlign: "center"
    },
    row: {
        fontSize: typography.body,
        color: colors.text,
        marginBottom: spacing.sm
    }
});

export default styles;
