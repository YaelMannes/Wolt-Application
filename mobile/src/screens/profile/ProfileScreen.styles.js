import { StyleSheet } from "react-native";
import { radius, spacing, typography, shadows } from "../../styles/theme";

// אנחנו מקבלים את ה-colors כפרמטר ומחזירים את כל הסטיילים שהיו לך
const getDynamicStyles = (colors) => StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.xl,
        backgroundColor: colors.background, // דינמי
        justifyContent: "center"
    },
    card: {
        backgroundColor: colors.surface, // דינמי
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
        borderColor: colors.primary // קבוע
    },
    title: {
        fontSize: typography.title,
        fontWeight: "900",
        color: colors.text, // דינמי
        marginBottom: spacing.lg,
        textAlign: "center"
    },
    row: {
        fontSize: typography.body,
        color: colors.text, // דינמי
        marginBottom: spacing.sm
    }
});

export default getDynamicStyles;