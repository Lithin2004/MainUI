import { useState } from "react";
import "./UserHomePage.css";
import Navbar from "./Navbar"; // Import Navbar
import SOSButton from "./SOSButton"; // Import SOSButton
import Footer from "./Footer"; // Import Footer

// Feature Components
import Appointment from "./Appointment";
import Remedies from "./Remedies";
import Reports from "./Reports";
import Ecommerce from "./Ecommerce";
import LabTesting from "./LabTesting";


// import Image1Click from "./Image1Click";

// import Image2Click from "./Image2Click";
// import Image3Click from "./Image3Click";
// import Image4Click from "./Image4Click";
// import Image5Click from "./Image5Click";
// import Image6Click from "./Image6Click";
// import Image7Click from "./Image7Click";
// import Image8Click from "./Image8Click";
// import Image9Click from "./Image9Click";

import bgImage from "./images/newbg3.jpg";

import oneImage from "./images/i8.jpg";
import twoImage from "./images/i12.jpg";
import threeImage from "./images/f1.png";
import fourImage from "./images/i4.jpg";
import fiveImage from "./images/i6.jpg";
import sixImage from "./images/i5.jpg";
import sevenImage from "./images/i7.jpg";
import eightImage from "./images/i2.jpg";
import nineImage from "./images/i9.jpg";


function UserHomePage() {
  const [openPopup, setOpenPopup] = useState(null); // stores which image popup is open

  return (
    <>
      <Navbar />

      {/* Main Section (Hero) */}
      <div
        className="main-section"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          margin: 0,
          padding: 0,
          boxSizing: "border-box",
          position: "relative"
        }}
      >

        {/* Main Section Images */}

        {/*<img className="one" src={oneImage} alt="photo1" onClick={() => setOpenPopup(1)} />*/}
        {/* <img className="two" src={twoImage} alt="photo2" onClick={() => setOpenPopup(2)} /> */}
        <img className="three" src={threeImage} alt="Appointment" onClick={() => setOpenPopup('appointment')} title="Book Appointment" />
        <img className="four" src={fourImage} alt="Remedies" onClick={() => setOpenPopup('remedies')} title="Home Remedies" />
        <img className="five" src={fiveImage} alt="Reports" onClick={() => setOpenPopup('reports')} title="Medical Reports" />
        <img className="six" src={sixImage} alt="Ecommerce" onClick={() => setOpenPopup('ecommerce')} title="Pharmacy" />
        <img className="seven" src={sevenImage} alt="LabTesting" onClick={() => setOpenPopup('labtesting')} title="Lab Testing" />

        {/* <img className="eight" src={eightImage} alt="photo8" onClick={() => setOpenPopup(8)} /> */}
        {/*<img className="nine" src={nineImage} alt="photo9" onClick={() => setOpenPopup(9)} />*/}

        {/* Modal Overlay System */}
        {openPopup && (
          <div className="modal-overlay" onClick={() => setOpenPopup(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setOpenPopup(null)}>&times;</button>

              {openPopup === 'appointment' && <Appointment />}
              {openPopup === 'remedies' && <Remedies />}
              {openPopup === 'reports' && <Reports />}
              {openPopup === 'ecommerce' && <Ecommerce />}
              {openPopup === 'labtesting' && <LabTesting />}

            </div>
          </div>
        )}
      </div>


      {/* SOS Button */}
      <SOSButton />

      {/* Footer */}
      <Footer />
    </>
  );
}


export default UserHomePage;

