import { Container,Row } from "react-bootstrap";
import EmployeeCard from "../components/EmployeeCard.jsx";

function Home({ employees }) {
    
    return (
        <>
        <h1 className="text-center mt-4">Employee Directory</h1>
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
