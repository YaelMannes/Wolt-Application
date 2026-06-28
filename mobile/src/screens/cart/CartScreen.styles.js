import { StyleSheet } from "react-native"; 
import { colors, radius, spacing, typography, shadows } from "../../styles/theme"; 

const styles = StyleSheet.create({ 
    container: { 
        flex: 1, 
        padding: spacing.xl, 
        backgroundColor: colors.background 
    }, 
    header: {
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: spacing.lg 
    }, 
    title: { 
        fontSize: typography.title, 
        fontWeight: "900", 
        color: colors.text 
    }, 
    empty_card: { 
        backgroundColor: colors.surface, 
        borderRadius: radius.xl, 
        padding: spacing.xl, 
        borderWidth: 1, 
        borderColor: colors.border, 
        ...shadows.card 
    }, 
    empty_title: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: colors.text, 
        marginBottom: spacing.sm 
    }, 
    empty_text: { 
        color: colors.text_muted, 
        lineHeight: 21 
    }, 
    item_card: { 
        backgroundColor: colors.surface, 
        borderRadius: radius.md, 
        padding: spacing.lg, 
        marginBottom: spacing.sm, 
        flexDirection: "row", 
        alignItems: "center", 
        borderWidth: 1, 
        borderColor: colors.border, 
        ...shadows.card 
    }, 
    item_name: { 
        fontSize: typography.body, 
        fontWeight: "700", 
        color: colors.text, 
        marginBottom: 4 
    }, 
    item_price: { 
        fontSize: typography.body, 
        fontWeight: "800", 
        color: colors.primary_dark 
    }, 
    qty_row: { 
        flexDirection: "row", 
        alignItems: "center", 
        gap: spacing.sm 
    }, 
    qty_btn: { 
        backgroundColor: colors.primary, 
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
        color: colors.text, 
        minWidth: 20, 
        textAlign: "center" 
    }, 
    remove_btn: { 
        marginLeft: spacing.sm 
    }, 
    remove_text: { 
        fontSize: 25,
        color: colors.danger || "#FF3B30"
    }, 
    summary_card: { 
        backgroundColor: colors.surface,
        borderRadius: radius.xl, 
        padding: spacing.lg, 
        borderWidth: 1, 
        borderColor: colors.border, 
        ...shadows.card, 
        marginTop: spacing.md 
    }, 
    summary_row: { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        marginBottom: spacing.sm 
    }, 
    summary_label: { 
        color: colors.text_muted, 
        fontSize: typography.body 
    }, 
    summary_value: { 
        color: colors.text, 
        fontSize: typography.body, 
        fontWeight: "700" 
    }, 
    total_row: { 
        borderTopWidth: 1, 
        borderTopColor: colors.border, 
        paddingTop: spacing.sm, 
        marginTop: spacing.xs, 
        marginBottom: spacing.lg 
    }, 
    total_label: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: colors.text 
    }, 
    total_value: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: colors.primary_dark 
    }, 
    container: {
        flex: 1,
        paddingBottom: 100, 
    },
    contentContainerStyle: {
        paddingBottom: 100,
    }
}); 
export default styles;
