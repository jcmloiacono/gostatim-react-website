import React, { useState, useEffect, useRef } from 'react';
import '../App.css';
import { Formik } from 'formik';
import emailjs from '@emailjs/browser';
import { Col, Row, Form, Container } from 'react-bootstrap';
import Translator from '../components/data.json';

const Unsuscription = () => {
  //Tranlation
  const [language, setLanguage] = useState('en');
  const [content, setContent] = useState({});
  const form = useRef();
  const [successMessage, setSuccessMessage] = useState("");
  const sendEmail = (e) => {
    emailjs.sendForm('service_asfzmv5', 'template_lpkwy5w', form.current, 'PGDmygcUyzyjn5RzD')
      .then((result) => {
        console.log(result.text);
        setSuccessMessage(" ✅ Thank you for contacting us! We’ve received your message and will get back to you as soon as possible.");
      }, (error) => {
        console.log(error.text);
        setSuccessMessage(" ⛔️ There has been an error sending the message, try again.");
      });
  };

  useEffect(() => {
    if (language === 'en') {
      setContent(Translator.en)
      setFont("font-en")
    } else if (language === 'gr') {
      setContent(Translator.gr)
      setFont("font-gr")
    }
    console.log(font)
  })

  //Fonts
  const [font, setFont] = useState('');

  const changeLanguage = (e) => {
    setLanguage(e);
    if (e === 'en') {
      setFont("font-en")
    } else {
      setFont("font-gr")
    }

  }
  
  
  return (
   
    <Formik
      initialValues={{ email: '', name: '', surn: '', tel: '', question: '', message: '' }}
      validate={values => {
        const errors = {};
        if (!values.email) {
          errors.email = 'Required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
          errors.email = 'Invalid email address';
        }
        if (!values.name) {
          errors.name = 'Required';
        }
        if (!values.surn) {
          errors.surn = 'Required';
        }
        if (!values.tel) {
          errors.tel = 'Required';
        } else if (!/^[0-9]{8,15}$/.test(values.tel)) {
          errors.tel = 'Invalid tel number';
        }
        return errors;
      }}
      onSubmit={(values, { setSubmitting }) => {
        setTimeout(() => {
          setSubmitting(false);
        }, 400);
        sendEmail(values);
      }}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        isSubmitting,
      }) => (
        <> {/* Este Fragment evita el error de JSX */}
         <h3>Close your Account</h3>
          <div className='container'>
            <Form ref={form} id="contactForm" className="form-group required" onSubmit={handleSubmit}>
              <Row className="container">
                <Form.Group as={Col} >
                  <Form.Label value="name">{content.Contact1}</Form.Label>
                  <Form.Control
                    style={{ border: errors.name && touched.name ? '1px solid red' : '1px solid #ced4da' }}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.name}
                    name="name"
                    id="name"
                    type="text"
                    placeholder={content.Contact1}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3" as={Col}>
                  <Form.Label value="id_artists">{content.Contact2}</Form.Label>
                  <Form.Control
                    style={{ border: errors.surn && touched.surn ? '1px solid red' : '1px solid #ced4da' }}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.surn}
                    name="surn"
                    id="id_artists"
                    placeholder={content.Contact2}
                  />
                </Form.Group>
              </Row>
  
              <Row className="container">
                <Form.Group className="mb-3">
                  <Form.Label value="artists">{content.Contact3}</Form.Label>
                  <Form.Control
                    style={{ border: errors.email && touched.email ? '1px solid red' : '1px solid #ced4da' }}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.email}
                    name="email"
                    id="artists"
                    placeholder={content.Contact3}
                  />
                </Form.Group>
              </Row>
  
              <Row className="container">
                <Form.Group>
                  <Form.Label value="popularity">{content.Contact4}</Form.Label>
                  <Form.Control
                    style={{ border: errors.tel && touched.tel ? '1px solid red' : '1px solid #ced4da' }}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.tel}
                    name="tel"
                    id="popularity"
                    placeholder={content.Contact4}
                  />
                </Form.Group>
              </Row>
  
              <Row className="container">
                <Form.Group className="mb-2">
                  <Form.Label value="artists"></Form.Label>
                </Form.Group>
              </Row>
  
              <Container>
                <Row className="container">
                  <Form.Select name="question">
                    <option>{content.Contact5}</option>
                    <option value="2">{content.Contact6}</option>
                    <option value="3">{content.Contact7}</option>
                  </Form.Select>
                </Row>
              </Container>
  
              <Row className="container">
                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                  <Form.Label></Form.Label>
                  <Form.Control name="message" as="textarea" rows={3} placeholder={content.Contact8} />
                </Form.Group>
              </Row>
            </Form>
  
            <hr style={{ background: "#ced4da", height: "2px", border: "none", flex: 1 }} />
          </div>
  
          {/* Mensaje de éxito */}
          {successMessage && <p className="text-success">{successMessage}</p>}
        </>
      )}
    </Formik>
  );
};
  

export default Unsuscription;