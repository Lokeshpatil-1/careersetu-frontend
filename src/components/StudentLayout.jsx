import { Outlet } from "react-router-dom";
import CommonStudentSidebar from "./CommonStudentSidebar";

function StudentLayout() {
    return (
        <div className="student-dashboard">

            <CommonStudentSidebar />

            <Outlet />

        </div>
    );
}

export default StudentLayout;