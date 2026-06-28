import { StyleSheet } from "react-native"; 
import { colors, radius, spacing, typography, shadows } from "../../styles/theme"; 

const styles = StyleSheet.create({ 
    container: { 
        flex: 1, 
        padding: spacing.xl, 
        backgroundColor: colors.background 
    }, 
    title: { 
        fontSize: typography.title, 
        fontWeight: "900", 
        color: colors.text, 
        marginBottom: spacing.xs 
    }, 
    subtitle: { 
        fontSize: typography.body, 
        color: colors.text_muted, 
        marginBottom: spacing.lg 
    }, 
    summary_card: { 
        backgroundColor: colors.surface, 
        borderRadius: radius.xl, 
        padding: spacing.lg, 
        marginBottom: spacing.lg, 
        borderWidth: 1, 
        borderColor: colors.border, 
        ...shadows.card 
    }, 
    item: { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        paddingVertical: spacing.sm, 
        borderBottomWidth: 1, 
        borderBottomColor: colors.border 
    }, 
    item_name: { 
        fontSize: typography.body, 
        color: colors.text, 
        fontWeight: "700" 
    }, 
    item_price: { 
        fontSize: typography.body, 
        color: colors.text, 
        fontWeight: "800" 
    }, 
    total_box: { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        marginTop: spacing.lg 
    }, 
    total_text: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: colors.text 
    }, 
    total_price: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: colors.primary_dark 
    }, 
    section: { 
        backgroundColor: colors.surface, 
        borderRadius: radius.xl, 
        padding: spacing.lg, 
        marginBottom: spacing.lg, 
        borderWidth: 1, 
        borderColor: colors.border, 
        ...shadows.card 
    }, 
    section_title: { 
        fontSize: typography.subtitle, 
        fontWeight: "900", 
        color: colors.text, 
        marginBottom: spacing.md 
    }, 
    input: { 
        borderWidth: 1, 
        borderColor: colors.border, 
        borderRadius: radius.sm, 
        padding: spacing.md, 
        marginBottom: spacing.md, 
        fontSize: typography.body, 
        color: colors.text, 
        backgroundColor: colors.background 
    }, 
    label: { 
        fontSize: typography.small, 
        fontWeight: "700", 
        color: colors.text_muted, 
        marginBottom: spacing.xs 
    }, 
    picker_row: { 
        flexDirection: "row", 
        flexWrap: "wrap", 
        gap: 4, 
        marginBottom: spacing.md 
    }, 
    picker_chip: { 
        paddingHorizontal: spacing.sm, 
        paddingVertical: 4, 
        borderRadius: radius.round, 
        borderWidth: 1, 
        borderColor: colors.border, 
        backgroundColor: colors.background 
    }, 
    picker_chip_active: { 
        backgroundColor: colors.primary, 
        borderColor: colors.primary 
    }, 
    chip_text: { 
        fontSize: typography.small, 
        color: colors.text_muted 
    }, 
    chip_text_active: { 
        fontSize: typography.small, 
        color: "#fff", 
        fontWeight: "700" 
    },
    input: {
        backgroundColor: '#F8F9FA', // אפור בהיר מאוד (וולט סטייל)
    borderWidth: 0, // הסרת גבולות חדים
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: 16,
    color: colors.text,
    marginBottom: spacing.md,
    },
    summary_card: {
        backgroundColor: '#fff',
        borderRadius: radius.xl,
        padding: spacing.lg,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
        marginBottom: spacing.xl,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.sm,
    }
}); 
export default styles;
