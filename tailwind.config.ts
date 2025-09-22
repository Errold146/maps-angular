module.exports = {
    content: [
        "./src/**/*.{html,ts}",
    ],
    theme: {
        extend: {},
    },
    daisyui: {
        themes: [ 'dim' ]
    },
    plugins: [
        require( 'daisyui' )
    ],
}
