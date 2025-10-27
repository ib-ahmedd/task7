import styled from "styled-components";

const Section = styled.section`
  background-color: #1e40af;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 80px 20px;
`;

const Heading = styled.h2`
  marging: 0;
  font-size: 2.2rem;
  margin-bottom: 10px;
`;

const Paragraph = styled.p`
  font-size: 1.1rem;
  max-width: 600px;
  margin-bottom: 20px;
`;

const Link = styled.a`
  background: white;
  color: #1e40af;
  padding: 10px 20px;
  font-size: 1rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
`;

function Hero() {
  return (
    <Section id="home" class="hero">
      <Heading>Apex Tech Solutions</Heading>
      <Paragraph>
        We build responsive websites, apps, and scalable cloud systems that grow
        with your business.
      </Paragraph>
      <Link href="#contact"> Get in Touch </Link>
    </Section>
  );
}

export default Hero;
