import { Container,Row } from "react-bootstrap";
import EmployeeCard from "../components/EmployeeCard.jsx";

function Home({ employees }) {
    
    return (
        <>
        <Container>
          <Row>
    {employees.map((employee) => (
        <EmployeeCard
            key={employee.id}
            employee={employee}
        />
    ))}
</Row>
</Container>
        </>
    )
}
export default Home;
