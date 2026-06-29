async function researchAgent(state) {

    console.log("Research Agent Running...");

    return {
        ...state,
        company: state.company
    };

}

module.exports = researchAgent;