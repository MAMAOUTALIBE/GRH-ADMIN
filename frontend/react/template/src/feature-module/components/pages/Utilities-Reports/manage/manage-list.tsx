import { useState } from "react";
import { Link } from "react-router";
import { all_routes } from "../../../../routes/all_routes";
import { accountRolesdata } from "../../../../../core/json/accountRolesdata";
import CommonSelect from "../../../../../core/common/common-select/commonSelect";
import { StatusActive } from "../../../../../core/common/selectOption";
import Datatable from "../../../../../core/common/dataTable";
import { leadershipRolesData } from "../../../../../core/json/leadershipRolesData";
import ManageListModal from "./modal";

const ManageList = () => {
  const data = accountRolesdata;
  const columns = [
    {
      title: "Role",
      dataIndex: "Role",
      render: (text: string) => (
        <h6 className="fs-14 mb-0">
          <Link to={`${
              text === "Super Admin" ? "/manage-super-admin" :
              text === "Admin" ? "/manage-admin" :
              text === "Payroll Admin" ? "/manage-payroll" :
              "/manage-team-member" 
            }`}
          >{text}</Link>
        </h6>
      ),
      sorter: (a: any, b: any) => a.Role.length - b.Role.length,
    },
    {
      title: "Description",
      dataIndex: "Description",
      sorter: (a: any, b: any) => a.Description.length - b.Description.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: () => (
        <div>
          <CommonSelect
            options={StatusActive}
            className="select"
            defaultValue={StatusActive[1]}
          />
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "Action",
      dataIndex: "Role",
      render: (text: any) => (
        <div className="d-inline-flex align-items-center">
          <Link
            to={`${
              text === "Super Admin" ? "/manage-super-admin" :
              text === "Admin" ? "/manage-admin" :
              text === "Payroll Admin" ? "/manage-payroll" :
              "/manage-team-member" 
            }`}
            className="btn btn-icon btn-sm btn-outline-white border-0"
          >
            <i className="ti ti-shield" />
          </Link>
          <Link
            to="#"
            className="btn btn-icon btn-sm btn-outline-white border-0"
            data-bs-toggle="modal"
            data-bs-target="#edit_modal"
          >
            <i className="ti ti-edit" />
          </Link>
          <Link
            to="#"
            className="btn btn-icon btn-sm btn-outline-white border-0"
            data-bs-toggle="modal"
            data-bs-target="#delete_modal"
          >
            <i className="ti ti-trash" />
          </Link>
        </div>
      ),
      sorter: (a: any, b: any) => a.Action.length - b.Action.length,
    },
  ];
  const dataOne = leadershipRolesData;
  const columnsOne = [
    {
      title: "Role",
      dataIndex: "Role",
      render: (text: string) => (
        <h6 className="fs-14 mb-0">
          <Link to={`${
              text === "Line Manager" ? "/manage-line-manager" :
              text === "Team Lead" ? "/manage-team-lead" :
              "/manage-time-off-approver" 
            }`}
          >{text}</Link>
        </h6>
      ),
      sorter: (a: any, b: any) => a.Role.length - b.Role.length,
    },
    {
      title: "Description",
      dataIndex: "Description",
      sorter: (a: any, b: any) => a.Description.length - b.Description.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: () => (
        <div>
          <CommonSelect
            options={StatusActive}
            className="select"
            defaultValue={StatusActive[2]}
          />
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "Action",
      dataIndex: "Role",
      render: (text: any) => (
        <div className="d-inline-flex align-items-center">
          <Link
            to={`${
              text === "Line Manager" ? "/manage-line-manager" :
              text === "Team Lead" ? "/manage-team-lead" :
              "/manage-time-off-approver" 
            }`}
            className="btn btn-icon btn-sm btn-outline-white border-0"
          >
            <i className="ti ti-shield" />
          </Link>
          <Link
            to="#"
            className="btn btn-icon btn-sm btn-outline-white border-0"
            data-bs-toggle="modal"
            data-bs-target="#edit_modal"
          >
            <i className="ti ti-edit" />
          </Link>
          <Link
            to="#"
            className="btn btn-icon btn-sm btn-outline-white border-0"
            data-bs-toggle="modal"
            data-bs-target="#delete_modal"
          >
            <i className="ti ti-trash" />
          </Link>
        </div>
      ),
      sorter: (a: any, b: any) => a.Action.length - b.Action.length,
    },
  ];
  const [searchText] = useState<string>("");
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* Page Header */}
          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
            <div className="flex-grow-1">
              <h5 className="fw-bold">Manage</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Manage
                  </li>
                </ol>
              </nav>
            </div>
            <Link
              to="#"
              className="btn btn-primary"
              data-bs-toggle="modal"
              data-bs-target="#add_modal"
            >
              <i className="ti ti-circle-plus me-1" />
              New Role
            </Link>
          </div>
          {/* End Page Header */}
          <div
            className="d-flex align-items-center flex-wrap nav-tab-dark row-gap-2 mb-3"
            role="tablist"
          >
            <Link
              to="#nav_tab_1"
              className="btn btn-sm btn-light border active fs-14 me-2"
              data-bs-toggle="tab"
              role="tab"
            >
              Account Roles
            </Link>
            <Link
              to="#nav_tab_2"
              className="btn btn-sm btn-light border fs-14 me-2"
              data-bs-toggle="tab"
              role="tab"
            >
              Leadership Roles
            </Link>
          </div>
          <div className="tab-content">
            <div
              className="tab-pane show active"
              id="nav_tab_1"
              role="tabpanel"
            >
              <div className="table-responsive">
                <Datatable
                  columns={columns}
                  dataSource={data}
                  Selection={false}
                  searchText={searchText}
                />
              </div>
            </div>
            <div className="tab-pane" id="nav_tab_2" role="tabpanel">
              <div className="table-responsive">
                <Datatable
                  columns={columnsOne}
                  dataSource={dataOne}
                  Selection={false}
                  searchText={searchText}
                />
              </div>
            </div>
          </div>
        </div>
        {/* End Content */}
        {/* Footer Start */}
        <div className="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3">
          <p className="text-dark mb-0">
            2025 ©{" "}
            <Link to="#" className="link-primary">
              Dleo HR
            </Link>
            , All Rights Reserved
          </p>
          <p className="text-dark mb-0">
            Design &amp; Developed by{" "}
            <Link
              to="https://dreamstechnologies.com/"
              target="_blank"
              className="link-primary"
            >
              Dreams Technologies
            </Link>
          </p>
        </div>
        {/* Footer End */}
      </div>
      {/* ========================
			End Page Content
		========================= */}

    <ManageListModal />
    </>
  );
};

export default ManageList;
