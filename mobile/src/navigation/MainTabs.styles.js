import { colors } from "../styles/theme";

const styles = {
    screen_options: {
        headerStyle: {
            backgroundColor: colors.surface
        },
        headerTitleStyle: {
            fontWeight: "900",
            color: colors.text
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text_muted,
        tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            height: 62,
            paddingBottom: 8,
            paddingTop: 6
        },
        tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "700"
        }
    }
};

export default styles;
