export default {
    state: {
        loading: false,
        redirect: false,
    },
    reducers: {
        loading: (state) => {
            return {
                ...state,
                loading: true
            };
        },
        idle: (state) => {
            return {
                ...state,
                loading: false
            };
        },
    }
}