export default {
    props: {
        r: Number,
        g: Number,
        b: Number,
        a: Number
    },
    render() {
        return <svg xmlns='http://www.w3.org/2000/svg'>
            <filter id='filter' color-interpolation-filters="sRGB">
                <feColorMatrix type='matrix' values="0 0 0 0 0"></feColorMatrix>
            </filter>
        </svg>;
    }
}