import { StyleSheet, Platform } from "react-native"; 
import { colors, radius, spacing, typography, shadows } from "../../styles/theme"; 

const styles = StyleSheet.create({ 
    safeArea: {
        flex: 1,
        backgroundColor: colors.background
    },
    headerContainer: {
        paddingHorizontal: spacing.xl,
        paddingBottom: spacing.md,
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        marginBottom: spacing.sm,
    },
    container: { 
        flex: 1, 
        paddingHorizontal: spacing.xl,
        backgroundColor: colors.background,
    }, 
    title: { 
        fontSize: typography.title, 
        fontWeight: "900", 
        color: colors.text, 
    }, 
    card: { 
        backgroundColor: colors.surface, 
        borderRadius: radius.xl, 
        padding: spacing.lg, 
        marginBottom: spacing.md, 
        borderWidth: 1, 
        borderColor: colors.border, 
        ...shadows.card 
    }, 
    card_title: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: colors.text, 
        marginBottom: spacing.sm 
    }, 
    card_text: { 
        color: colors.text_muted, 
        lineHeight: 21 
    },
    header: { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        marginBottom: spacing.sm 
    }, 
    restaurant: { 
        fontSize: typography.body, 
        fontWeight: "900", 
        color: colors.text 
    }, 
    date: { 
        fontSize: typography.small, 
        color: colors.text_muted 
    }, 
    divider: { 
        height: 1, 
        backgroundColor: colors.border, 
        marginBottom: spacing.sm 
    }, 
    item_row: { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        marginBottom: spacing.xs 
    }, 
    item_name: { 
        fontSize: typography.body, 
        color: colors.text 
    }, 
    item_price: { 
        fontSize: typography.body, 
        color: colors.text,
        fontWeight: "700" 
    }, 
    total: { 
        fontSize: typography.body, 
        fontWeight: "900", 
        color: colors.primary_dark, 
        textAlign: "right", 
        marginTop: spacing.sm 
    } 
});

export default styles;