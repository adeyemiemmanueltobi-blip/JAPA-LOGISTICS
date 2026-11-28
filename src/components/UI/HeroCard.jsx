

const HeroCard = ({card, top, styling, children, h4text, h3text}) => {
    return (
        <div className={card}>
            <div className={top} style={styling}>
                {/* <i class="ri-plane-line" style={{ color: "#585802ff" }}></i> */}
                {children}
            </div>
            <h4>{h4text}</h4>
            <h3>{h3text}</h3>
        </div>
    )
}

export default HeroCard;