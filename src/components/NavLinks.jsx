import styled from "styled-components";

const Title = styled.h1`
  margin: 0;
  font-size: 1.6rem;
`;

const Header = styled.header`
  background: #1e40af;
  color: white;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Nav = styled.nav`
  display: flex;
  gap: 20px;
`;

const Link = styled.a`
  color: white;
  text-decoration: none;
  font-size: 1rem;
`;

function NavLinks() {
  return (
    <Header>
      <Title>Apex Tech Solutions</Title>
      <Nav>
        <Link href="#home">Home</Link>
        <Link href="#about">About</Link>
        <Link href="#services">Services</Link>
        <Link href="#contact">Contact</Link>
      </Nav>
    </Header>
  );
}

export default NavLinks;
