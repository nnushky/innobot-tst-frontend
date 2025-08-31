import {
  Card,
  CardBody,
  CardTitle,
  Container,
  FormControl,
  FormGroup,
  FormLabel,
  Nav,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
  NavDropdown,
  NavLink,
} from "react-bootstrap";

export default function AuthScreen() {
  return (
    <Container>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <NavbarBrand>Innobot Test</NavbarBrand>
          <NavbarToggle aria-controls="basic-navbar-nav" />
          <NavbarCollapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <NavLink href="#home">Home</NavLink>
              <NavLink href="#link">Register</NavLink>
            </Nav>
          </NavbarCollapse>
        </Container>
      </Navbar>
        
      <Card>
        <CardTitle>Login to the system</CardTitle>
        <CardBody>
          <Container>
            <FormLabel>Email</FormLabel>
            <FormControl type={"text"} />
          </Container>
        </CardBody>
      </Card>
    </Container>
  );
}
