import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography, shadows } from "../../styles/theme";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header_card: {
        backgroundColor: colors.primary,
        paddingTop: 60,
        paddingBottom: 30,
        paddingHorizontal: spacing.xl,
        borderBottomLeftRadius: radius.xl,
        borderBottomRightRadius: radius.xl,
        marginBottom: spacing.md,
    },
    greeting: {
        color: "#ffffff",
        fontWeight: "900",
        marginBottom: spacing.sm,
        fontSize: typography.body
    },
    title: {
        fontSize: typography.title,
        fontWeight: "900",
        color: "#ffffff",
        marginBottom: spacing.md
    },
    categoryRow: {
        flexDirection: 'row',
        paddingHorizontal: spacing.md,
        marginBottom: 20,
    },
    dietaryRow: {
        flexDirection: 'row',
        paddingHorizontal: spacing.md,
        marginBottom: 20,
    },
    categoryPill: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 999,
        paddingHorizontal: 18,
        paddingVertical: 10,
        marginHorizontal: 5,
    },
    dietaryPill: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 999,
        paddingHorizontal: 14,
        paddingVertical: 8,
        marginHorizontal: 5,
    },
    activePill: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    activeDietary: {
        backgroundColor: "#ff9f1c",
        borderColor: "#ff9f1c",
    },
    pillText: {
        fontWeight: "800",
        color: colors.text,
    },
    activeText: {
        color: "#ffffff",
        fontWeight: "bold",
    },
    addCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
        marginVertical: 10,
        padding: 20,
        borderWidth: 2,
        borderColor: colors.primary,
        borderStyle: 'dashed',
        borderRadius: radius.lg,
        backgroundColor: '#e0f7fa',
    },
    plusIcon: {
        fontSize: 24,
        fontWeight: "bold",
        color: colors.primary,
        marginRight: 10,
    },
    addCardText: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.primary,
    },
    section_title: {
        fontSize: typography.subtitle,
        fontWeight: "900",
        color: colors.text,
        marginHorizontal: spacing.xl,
        marginBottom: spacing.md,
    },
    footer_background: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 120,
        backgroundColor: '#ffffff',
        zIndex: 0,
    },
});

export default styles;