const colors = {
    primary: "#00c2e8",
    primary_dark: "#0097b8",
    background: "#f6f8fb",
    surface: "#ffffff",
    text: "#16202a",
    text_muted: "#667085",
    border: "#e6edf2",
    danger: "#d92d20",
    success: "#12b76a",
    shadow: "#101828"
};

const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 28
};

const radius = {
    sm: 10,
    md: 14,
    lg: 20,
    xl: 28,
    round: 999
};

const typography = {
    title: 30,
    subtitle: 20,
    body: 16,
    small: 13
};

const shadows = {
    card: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 18,
        elevation: 3
    }
};

export { colors, spacing, radius, typography, shadows };
