import { colors } from "../styles/theme";

const styles = {
    screen_options: {
        headerStyle: {
            backgroundColor: colors.surface
        },
        headerTitleStyle: {
            color: colors.text,
            fontWeight: "800"
        },
        headerTintColor: colors.text
    },
    hidden_header: {
        headerShown: false
    },
    login_header: {
        title: "Login"
    },
    register_header: {
        title: "Register"
    }
};

export default styles;
