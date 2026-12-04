import { Col, Card } from "react-bootstrap";
import "./EmployeeCard.css";

function EmployeeCard({ employee }) {
    return (
        <Col md={3} className="mt-3">
            <Card className="h-100">

                <Card.Img
                    variant="top"
                    src={employee.image}
                    alt={employee.name}
                    className="employee-img"
                />

                <Card.Body>
                    <Card.Title>{employee.name}</Card.Title>

                    <Card.Text>
                        Job Title: {employee.jobTitle}
                    </Card.Text>

                    <Card.Text>
                        Department: {employee.department}
                    </Card.Text>

                    <Card.Text>
                        Email: {employee.email}
                    </Card.Text>

                    <Card.Text>
                        Location: {employee.location}
                    </Card.Text>

                    <Card.Text>
                        Status: {employee.employmentStatus}
                    </Card.Text>

                    <Card.Text>
                        Skills: {employee.skills.join(", ")}
                    </Card.Text>

                </Card.Body>
            </Card>
        </Col>
    );
}

export default EmployeeCard;