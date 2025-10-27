import { useState } from "react";
import styled from "styled-components";

const Section = styled.section`
  background: white;
  max-width: 700px;
  margin: 20px auto 40px;
  padding: 30px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

const Heading = styled.h2`
  margin: 0;
  text-align: center;
  margin-bottom: 20px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const TextInput = styled.input`
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  outline: none;
`;

const Textarea = styled.textarea`
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  outline: none;
  min-height: 100px;
  resize: vertical;
`;

const Button = styled.button`
  background: #1e40af;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
`;

function Contact() {
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setInputs((prev) => {
      return { ...prev, [name]: value };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Your message has been sent.");
    setInputs({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <Section id="contact" class="contact">
      <Heading>Contact Us</Heading>
      <Form onSubmit={handleSubmit}>
        <TextInput
          type="text"
          name="name"
          placeholder="Your Name"
          value={inputs.name}
          required
          onChange={handleChange}
        />
        <TextInput
          type="email"
          name="email"
          value={inputs.email}
          placeholder="Your Email"
          required
          onChange={handleChange}
        />
        <Textarea
          name="message"
          placeholder="Your Message"
          value={inputs.message}
          required
          onChange={handleChange}
        />
        <Button type="submit">Send Message</Button>
      </Form>
    </Section>
  );
}

export default Contact;
