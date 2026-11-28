import style from "../components/Hero.module.css"
import flight from "../assets/flight_img.jpg";
import HeroCard from "./UI/HeroCard"

const actions = [
    {
        id: 1,
        count: "120+",
        text: "Beautiful Destination",
        icon: "ri-plane-line",
        style1: { backgroundColor: '#e5d5f9' }
    },
    {
        id: 2,
        count: "10+",
        text: "Years Experience",
        icon: "ri-shield-check-fill",
        style1: { backgroundColor: '#fff9d8ff' }
    },
    {
        id: 3,
        count: "1M+",
        text: "Trusted by Million of users",
        icon: "ri-verified-badge-fill",
        style1: { backgroundColor: '#ffd0d0ff' }
    }
]


const Hero = () => {
    return (
        <section id={style.Hero}>
            <div className={style.heroContent}>
                <div>
                    <h1>A fly around oppotunity for <span className={style.textGradient}>The Massed.</span> </h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, sit dolores repudiandae exercitationem reiciendis eligendi ex sint? Sed, odio maxime.</p>
                </div>
                <div className={style.flightBookings}>
                    <button>Explore the world <i className="ri-flight-land-line"></i></button>
                    <button>Book a tour <i className="ri-global-off-line"></i></button>
                </div>
                <div className={style.tips}>
                    <div className={style.cardTip}>
                        <div className={style.logo}>
                            <i className="ri-shield-cross-line"></i>
                        </div>
                        <div className={style.content}>
                            <h4>Safty flight</h4>
                            <p>With our experienced pilots and state-of-the-art aircraft, we ensure a safe and comfortable journey for all our passengers.</p>
                        </div>
                    </div>
                    <div className={style.cardTip}>
                        <div className={style.logo}>
                            <svg style={{ width: '24px', height: '24px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="Map-Search--Streamline-Sharp-Remix">
                                <desc>
                                    Map Search Streamline Icon: https://streamlinehq.com
                                </desc>
                                <g id="map-search--map-search-magnifier-navigation-gps-travel">
                                    <path id="Union" fill="#000000" fill-rule="evenodd" d="M22.8602 1.8V0.24l-1.522 0.3424 -6.3821 1.436L8.574 0.5824 8.2965 0.52l-0.2771 0.064L1.3633 2.12l-0.9674 0.2232v20.9851l1.522 -0.3425L8.3 21.5498l3.7563 0.8452c-0.9824 -0.7989 -1.7512 -1.8502 -2.2076 -3.0552l-0.3007 -0.0677V3.36l4.16 0.936v5.8513c0.7709 -0.3391 1.6123 -0.5477 2.4961 -0.5978V4.2961l4.1601 -0.9361v7.22c1.0265 0.6216 1.8862 1.4911 2.496 2.5255V1.8ZM7.052 3.3688l-4.1601 0.96v15.8794l4.1601 -0.9361V3.3688Zm9.5681 10.6618c-1.5164 0 -2.7456 1.2292 -2.7456 2.7456s1.2292 2.7456 2.7456 2.7456 2.7456 -1.2292 2.7456 -2.7456 -1.2292 -2.7456 -2.7456 -2.7456Zm-5.2417 2.7456c0 -2.8949 2.3468 -5.2417 5.2417 -5.2417s5.2417 2.3468 5.2417 5.2417c0 0.9839 -0.2712 1.9047 -0.7427 2.6913l2.485 2.4852 -1.8073 1.8073 -2.4851 -2.485c-0.7867 0.4717 -1.7074 0.7429 -2.6916 0.7429 -2.8949 0 -5.2417 -2.3468 -5.2417 -5.2417Z" clip-rule="evenodd" stroke-width="1"></path>
                                </g>
                            </svg>
                        </div>
                        <div className={style.content}>
                            <h4>Discover the world</h4>
                            <p>Join us on an unforgettable journey to explore the most beautiful destinations around the globe.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className={style.display}>
                <div className={style.imgSection}>
                    <img src={flight} alt="" />
                </div>
                <div className={style.guarantee}>
                    {actions.map((card, index) => (
                        <HeroCard key={index} card={style.card} styling={card.style1} top={style.top} h4text={card.count} h3text={card.text}>
                            {card.icon == "ri-plane-line" && <i className={card.icon}></i>}
                            {card.icon == "ri-shield-check-fill" && <i className={card.icon} style={{ color: '#f6c411ff' }}></i>}
                            {card.icon == "ri-verified-badge-fill" && <i className={card.icon} style={{ color: '#f00' }}></i>}
                        </HeroCard>)
                    )}
                </div>
            </div>
        </section>
    )
}

export default Hero;