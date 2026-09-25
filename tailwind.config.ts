/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/app/**/*.{js,ts,jsx,tsx}',
        './src/components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        // colors: {
        //     // primary: '#2c3e50',
        //     primary: '#F5862E',
        //     secondary: '#233B74',
        //     accent: 'var(--color-accent)',
        //     accentcontent: 'var(--color-accent-content)',
        // },
        fontFamily: {
            sans: ["var(--font-poppins)"],
        },
        fontWeight: {
            normal: "400",
            medium: "500",
            semibold: "500",
            bold: "400",
        },
        extend: {
            colors: {
                // primary: '#2c3e50',
                primary: '#023E8A',
                secondary: '#233B74',
                accent: 'var(--color-accent)',
                accentcontent: 'var(--color-accent-content)',
                placeholder: 'var(--color-placeholder)',
                disable: 'var(--color-disable)',
                "field-border": 'var(-color-field-border)',
                mainbackground: 'var(--color-mainbackground)',
                border: 'var(--color-border)',
                other: 'var(--color-other)',
                progressBg: 'var(--color-progressBg)',
                strokecolor: 'var(--color-stroke-color)',
                textPrimary : 'var(--color-textPrimary)',
                error: 'var(--color-error)',
                green: 'var(--color-greenText)',
                pageBackground: 'var(--color-pageBackground)',
            },
            fontFamily: {
                sans: ["var(--font-poppins)"],
            },
            fontWeight: {
                normal: "400",
                medium: "500",
                semibold: "500",
                bold: "400",
            },
        },
    },
    plugins: [require('daisyui')],
    daisyui: {
        // themes: ["light"],// or create your own
        // darkTheme: false, // This disables dark mode
        daisyui: {
            themes: [
                {
                    light: {
                        // ...require("daisyui/src/colors/themes")["[data-theme=light]"],
                        // "primary": "#2c3e50",
                        primary: "var(--color-primary)",
                        secondary: "var(--color-secondary)",
                        "base-content": "var(--color-base-content)",
                        accent: "var(--color-accent)", // Custom token
                        accentcontent: 'var(--color-accent-content)',
                        strokecolor: 'var(--color-stroke-color)',
                    },
                },
                {
                    dark: {
                        // ...require("daisyui/src/colors/themes")["[data-theme=dark]"],
                        // "primary": "#2c3e50",
                        primary: "var(--color-primary)",
                        secondary: "var(--color-secondary)",
                        "base-content": "var(--color-base-content)",
                        accent: "var(--color-accent)", // Custom token
                        accentcontent: 'var(--color-accent-content)',
                        strokecolor: 'var(--color-stroke-color)',
                    },
                },
            ],
        },
        // themes: ["light", "dark", "cupcake"],
    },
}
