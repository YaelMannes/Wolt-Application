import { StyleSheet } from "react-native"; 
import { radius, spacing, typography, shadows } from "../../styles/theme"; 

export const getDynamicStyles = (themeColors, isDark) => StyleSheet.create({ 
    container: { 
        flex: 1, 
        padding: spacing.xl, 
        backgroundColor: themeColors.background 
    }, 
    header: {
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginHorizontal: spacing.md,
        marginBottom: spacing.lg 
    }, 
    title: { 
        fontSize: typography.title, 
        fontWeight: "900", 
        color: themeColors.text 
    }, 
    empty_card: { 
        backgroundColor: themeColors.surface, 
        borderRadius: radius.xl, 
        padding: spacing.xl, 
        borderWidth: 1, 
        borderColor: isDark ? "#333333" : themeColors.border, 
        ...shadows.card 
    }, 
    empty_title: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: themeColors.text, 
        marginBottom: spacing.sm 
    }, 
    empty_text: { 
        color: themeColors.text_muted, 
        lineHeight: 21 
    }, 
    item_card: { 
        backgroundColor: themeColors.surface, 
        borderRadius: radius.md, 
        padding: spacing.lg, 
        marginHorizontal: spacing.md,
        marginBottom: spacing.md, 
        flexDirection: "row", 
        alignItems: "center", 
        borderWidth: 1, 
        borderColor: isDark ? "#333333" : themeColors.border, 
        ...shadows.card 
    }, 
    item_name: { 
        fontSize: typography.body, 
        fontWeight: "700", 
        color: themeColors.text, 
        marginBottom: 4 
    }, 
    item_price: { 
        fontSize: typography.body, 
        fontWeight: "800", 
        color: themeColors.primary 
    }, 
    qty_row: { 
        flexDirection: "row", 
        alignItems: "center", 
        gap: spacing.sm 
    }, 
    qty_btn: { 
        backgroundColor: themeColors.primary, 
        borderRadius: radius.round, 
        width: 20, 
        height: 20, 
        justifyContent: "center", 
        alignItems: "center" 
    }, 
    qty_btn_text: { 
        color: "#fff", 
        fontSize: 18, 
        fontWeight: "900", 
        lineHeight: 20 
    }, 
    qty_text: { 
        fontSize: typography.body, 
        fontWeight: "800", 
        color: themeColors.text, 
        minWidth: 20, 
        textAlign: "center" 
    }, 
    remove_btn: { 
        marginLeft: spacing.sm 
    }, 
    remove_text: { 
        fontSize: 25,
        color: themeColors.danger || "#FF3B30"
    }, 
    summary_card: { 
        backgroundColor: themeColors.surface,
        borderRadius: radius.xl, 
        padding: spacing.lg, 
        marginHorizontal: spacing.md,
        marginBottom: spacing.md,
        borderWidth: 1, 
        borderColor: isDark ? "#333333" : themeColors.border,
        ...shadows.card, 
        marginTop: spacing.md 
    }, 
    summary_row: { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        marginBottom: spacing.md 
    }, 
    summary_label: { 
        color: themeColors.text_muted, 
        fontSize: typography.body 
    }, 
    summary_value: { 
        color: themeColors.text, 
        fontSize: typography.body, 
        fontWeight: "700" 
    }, 
    total_row: { 
        borderTopWidth: 1, 
        borderTopColor: isDark ? "#333333" : themeColors.border,
        paddingTop: spacing.sm, 
        marginTop: spacing.xs, 
        marginBottom: spacing.lg 
    }, 
    total_label: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: themeColors.text 
    }, 
    total_value: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: themeColors.primary 
    }, 
    container: {
        flex: 1,
        paddingBottom: 100, 
    },
    contentContainerStyle: {
        paddingBottom: 100,
    }
}); 

export default getDynamicStyles({
    background: "#f6f8fb",
    surface: "#ffffff",
    text: "#16202a",
    text_muted: "#667085",
    primary: "#00c2e8",
    border: "#e6edf2",
    danger: "#FF3B30"
}, false);
