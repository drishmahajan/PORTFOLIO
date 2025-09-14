import React from 'react';
import '../../pages/Project/ProjectPage.css'


/* Multi idioma */
import { FormattedMessage } from 'react-intl';

/* Swiper */
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper";

/* Img */
const proyectImg = require.context('../../img', true);

const Project = () => {
    return (
        <section className="proyectos" id="proyectos">
            <h2 className="heading">
                <FormattedMessage
                    id='projects'
                    defaultMessage='Projects'
                />
            </h2>
            <div className="proyect-site" data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="2000">
                <Swiper
                    spaceBetween={30}
                    loop={true}
                    grabCursor={true}
                    centeredSlides={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Pagination, Autoplay]}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    className='proyectos-slider mySwiper'
                >
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./proj1.png`)}
                            alt='proyectos'

                        />
                        <div className="content">
                            <h3>CODING PLATFORM</h3>
                            <p>
                               AUTO CODE
                            </p>
                            <p className="tecnologias">
                                React
                                <span> -</span> HTML
                                <span> -</span> TypeScript
                                <span> -</span> TAILWIND CSS
                                <span> -</span> React JS
                                <span> -</span> Next JS
                                <span> -</span> Firebase
                                <span> -</span> Express JS
                                <span> -</span> NodeJS
                                <span> -</span> MongoDB
                                <span> -</span> POSTMAN
                            </p>
                            <a href="https://leetcome-636ea.web.app/" className="custom-btn btn" target="_blank" rel="noopener noreferrer"><span>Demo</span></a>
                        
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./proj2.png`)}
                            alt='proyectos'

                        />
                        <div className="content">
                            <h3>HABBIT TRACKER</h3>
                            <p>
                                HABIT TRACKER
                            </p>
                            <p className="tecnologias">
                                React
                                <span> -</span> HTML
                                <span> -</span> JavaScript
                                <span> -</span> TAILWIND CSS
                                <span> -</span> React JS
                                <span> -</span> Express JS
                                <span> -</span> NodeJS
                                <span> -</span> MongoDB
                                <span> -</span> POSTMAN
                            </p>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./proj3.png`)}
                            alt='proyectos'

                        />
                        <div className="content">
                            <h3>CHAT-APPLICATION</h3>
                            <p>
                                CHAT CAT
                            </p>
                            <p className="tecnologias">
                                React
                                <span> -</span> HTML
                                <span> -</span> JavaScript
                                <span> -</span> Socket.io
                                <span> -</span> TAILWIND CSS
                                <span> -</span> React JS
                                <span> -</span> Express JS
                                <span> -</span> NodeJS
                            </p>
                            <a href="https://chat-cat-3jxv.onrender.com/" className="custom-btn btn" target="_blank" rel="noopener noreferrer"><span>Demo</span></a>

                        </div>
                    </SwiperSlide>
                </Swiper>
                <div className="swiper-pagination"></div>
            </div>
        
        </section>

    )
};
export default React.memo(Project);