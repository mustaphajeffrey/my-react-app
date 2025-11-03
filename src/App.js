import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Navbar, Card, Row, Col } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-4 text-center">
          <h1>Welcome to My First React-Bootstrap App 🚀</h1>
        </Container>

        {/* Cards Section */}
        <Container className="mt-4">
          <Row>
            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180" />
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>
                    This is a simple card built with React-Bootstrap.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180" />
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                    Cards are reusable and easy to style.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x180" />
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    React + Bootstrap = fast and clean UI.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
