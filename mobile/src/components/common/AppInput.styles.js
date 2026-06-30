import { StyleSheet } from "react-native";
import { radius, spacing } from "../../styles/theme";

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderRadius: radius.md,
        paddingVertical: 13,
        paddingHorizontal: spacing.lg,
        marginVertical: spacing.sm,
        fontSize: 16
    }
});

export default styles;
