import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      {/* Footer Start */}
      <div className="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3">
        <p className="text-dark mb-0">
          2025 ©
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
            {" "}
            Dreams Technologies
          </Link>
        </p>
      </div>
      {/* Footer End */}
    </>
  );
};

export default Footer;
