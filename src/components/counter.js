import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import CountUp from "react-countup";
import ScrollTrigger from "react-scroll-trigger";
import { IoIosPeople } from "react-icons/io";
import { CgAwards } from "react-icons/cg";
import { RiUserSettingsLine } from "react-icons/ri";

const Counter = () => {

    const [count, setCount] = useState(false);


    return (
        <section>
            <ScrollTrigger onEnter={() => setCount(true)} onExit={() => setCount(false)}>
                <div style={{
                    width: "100%",
                    background: "#E0AA22",
                    marginTop: "100px",
                    marginBottom: "300px",
                    color: "white",
                    padding: "50px",
                }}>
                    <Row>
                        <Col>
                            <div className="text-center">
                                <IoIosPeople className="text-center" style={{ fontSize: "50px" }} />
                            </div>
                            <h1 className="font-link text-center mt-1">
                                {count && <CountUp start={0} end={100} duration={2} delay={0} />}
                            </h1>
                            <h4 className="font-link text-center">Happy Clients</h4>
                        </Col>
                        <Col>
                            <div className="text-center">
                                <RiUserSettingsLine className="text-center" style={{ fontSize: "50px" }} />
                            </div>
                            <h1 className="font-link text-center mt-1">
                                {count && <CountUp start={0} end={100} duration={2} delay={0} />}
                            </h1>
                            <h4 className="font-link text-center">Deticated Staff</h4>
                        </Col>
                        <Col>
                            <div className="text-center">
                                <CgAwards className="text-center" style={{ fontSize: "50px" }} />
                            </div>
                            <h1 className="font-link text-center mt-1">
                                {count && <CountUp start={0} end={100} duration={2} delay={0} />}
                            </h1>
                            <h4 className="font-link text-center">Awards Achieved</h4>
                        </Col>
                    </Row>
                </div>
            </ScrollTrigger>
        </section>
    );
}

export default Counter;