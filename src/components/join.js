import React, { useState, useEffect } from "react";
import logo from '../logos/whiteWB.png'
import { Modal, Button, Col, Row, Form } from 'react-bootstrap';
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import QRCode from 'qrcode';
import MuiInput from '@mui/material/Input';
// import * as SMS from 'expo-sms';


const Joi = (props) => {

    const font = props.font;

    const [qr, setQr] = useState("");
    const [link, setLink] = useState("");
    // const [show, setShow] = useState(false);
    // const [phone, setPhone] = useState("");
    // const [message, setMessage] = useState("hello");

    // const handle = (e) => setPhone(e.target.value === '' ? '' : Number(e.target.value));

    useEffect(() => {
        GenerateQRCode();
        // checkAvail();
    }, [])

    const GenerateQRCode = () => {
        QRCode.toDataURL("https://itunes.apple.com/us/app/all-of-the-lights/id959389722?mt=8", {
            width: 150,
            margin: 2,
            color: {
                dark: '#E0AA22',
                light: '#2b2926'
            }
        }, (err, url) => {
            if (err) return console.error(err)
            console.log(url)
            setQr(url)
        })
    }

    // const checkAvail = async () => {
    //     const isSmsAvailable = await SMS.isAvailableAsync();
    //     setShow(isSmsAvailable);
    // } 

    // const sendSMS = async () => {
    //     const result = await SMS.sendSMSAsync(
    //         [phone],
    //         message
    //     );
    //     console.log(result);
    // }

    const control = useAnimation()
    const [ref, inView] = useInView()

    const boxVariant = {
        visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
        hidden: { opacity: 0, scale: 0 }
    };

    useEffect(() => {
        if (inView) {
            control.start("visible");
        } else {
            control.start("hidden");
        }
    }, [control, inView]);

    return (
        <section id="scroll" className="">
            <div className="container px-5">
                <div className="row gx-5 align-items-center">
                    <div className="col-lg-6 order-lg-1">
                        <div className="p-5">
                            <h2 className={`display-4 lh-1 mb-4 ${font}`}>Join the millions around the world who love Statim</h2>
                            <p className={`lead fw-normal mb-5 ${font}`}>Easily and securely spend, send, and manage your transactions—all in one place. Download the app on your phone or sign up for free online.</p>
                            <p></p>
                        </div>
                    </div>
                    <div className="col-lg-6 order-lg-2">
                        <motion.div
                            ref={ref}
                            variants={boxVariant}
                            initial="hidden"
                            animate={control}>
                            <div className="container text-center">
                                <img value={logo} src={qr} />
                                <p className={`fw-normal  mb-0 ${font} mt-3 mb-3`}>Scan the code to get the app.</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Joi;