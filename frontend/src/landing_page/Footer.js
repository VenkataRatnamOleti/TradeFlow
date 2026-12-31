import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <div className="container footer">
      <div className="row quick-links mb-5">
        <div className="col p-5">
          <img src="images/logo.svg" />
          <p className="mt-5 fs-6 copy-rights">
            © 2010 - 2026, TradeFlow Broking Ltd. All rights reserved.
          </p>
          <div className="col d-flex justify-content-around mt-5">
            <i className="fa fa-twitter" aria-hidden="true"></i>
            <i className="fa fa-facebook" aria-hidden="true"></i>
            <i className="fa fa-instagram" aria-hidden="true"></i>
            <i className="fa fa-linkedin" aria-hidden="true"></i>
          </div>
          <div className="col d-flex justify-content-around mt-5">
            <i className="fa fa-youtube-play" aria-hidden="true"></i>
            <i className="fa fa-whatsapp" aria-hidden="true"></i>
            <i className="fa fa-telegram" aria-hidden="true"></i>
          </div>
          <div
            className="col d-flex justify-content-between mt-5"
            style={{ width: "70%" }}
          >
            <img src="images/googlePlayBadge.svg" className="m-4 mx-0" />
            <img src="images/appstoreBadge.svg" className="m-4" />
          </div>
        </div>
        <div className="col">
          <h4>Account</h4>
          <ul className="list-unstyled">
            <li>
              <p>Open demat account</p>
            </li>
            <li>
              <p>Minor demat account</p>
            </li>
            <li>
              <p>NRI demat account</p>
            </li>
            <li>
              <p>HUF demat account</p>
            </li>
            <li>
              <p>Commodity</p>
            </li>
            <li>
              <p>Dematerialisation</p>
            </li>
            <li>
              <p>Fund transfer</p>
            </li>
            <li>
              <p>MTF</p>
            </li>
          </ul>
        </div>
        <div className="col">
          <h4>Support</h4>
          <ul className="list-unstyled">
            <li>
              <p>Contact us</p>
            </li>
            <li>
              <p>Support portal</p>
            </li>
            <li>
              <p>How to file a complaint?</p>
            </li>
            <li>
              <p>Status of your complaints</p>
            </li>
            <li>
              <p>Bulletin</p>
            </li>
            <li>
              <p>Circular</p>
            </li>
            <li>
              <p>Z-Connect blog</p>
            </li>
            <li>
              <p>Downloads</p>
            </li>
          </ul>
        </div>
        <div className="col">
          <h4>Company</h4>
          <ul className="list-unstyled">
            <li>
              <p>About</p>
            </li>
            <li>
              <p>Philosophy</p>
            </li>
            <li>
              <p>Press & media</p>
            </li>
            <li>
              <p>Careers</p>
            </li>
            <li>
              <p>TradeFlow Cares (CSR)</p>
            </li>
            <li>
              <p>TradeFlow.tech</p>
            </li>
            <li>
              <p>Open source</p>
            </li>
            <li>
              <p>Referral program</p>
            </li>
          </ul>
        </div>
        <div className="col">
          <h4>Quick links</h4>
          <ul className="list-unstyled">
            <li>
              <p>Upcoming IPOs</p>
            </li>
            <li>
              <p>Brokerage charges</p>
            </li>
            <li>
              <p>Market holidays</p>
            </li>
            <li>
              <p>Economic calendar</p>
            </li>
            <li>
              <p>Calculators</p>
            </li>
            <li>
              <p>Markets</p>
            </li>
            <li>
              <p>Sectors</p>
            </li>
            <li>
              <p>Gift Nifty</p>
            </li>
          </ul>
        </div>
      </div>
      <div className="row para mt-5 p-8">
        <p>
          TradeFlow Broking Limited: Member of NSE, BSE, MCX &amp; MSEI – SEBI
          Registration no.: INZ000031633 CDSL/NSDL: Depository services through
          TradeFlow Broking Limited – SEBI Registration no.: IN-DP-431-2019,
          CIN: U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross,
          Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase,
          Bengaluru - 560078, Karnataka, India. For any complaints pertaining to
          securities broking please write to
          <span className="blue">complaints@TradeFlow.com</span>, for DP related
          to <span className="blue">dp@TradeFlow.com</span>. Please ensure you
          carefully read the Risk Disclosure Document as prescribed by SEBI{" "}
          <span aria-hidden="true">|</span> ICF
        </p>
        <p>
          Procedure to file a complaint on{" "}
          <span className="blue">SEBI SCORES</span>/
          <span className="blue">SMARTODR</span>: Register on SCORES portal
          &amp; SMARTODR. Mandatory details for filing complaints on SCORES:
          Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
          Communication, Speedy redressal of grievances
        </p>

        <p>
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing.
        </p>
        <p>
          Attention investors: 1) Stock brokers can accept securities as margins
          from clients only by way of pledge in the depository system w.e.f
          September 01, 2020. 2) Update your e-mail and phone number with your
          stock broker / depository participant and receive OTP directly from
          depository on your e-mail and/or mobile number to create pledge. 3)
          Check your securities / MF / bonds in the consolidated account
          statement issued by NSDL/CDSL every month.
        </p>
        <p>
          India's largest broker based on networth as per NSE.{" "}
          <span className="blue">NSE broker factsheet</span>
        </p>
        <p>
          "Prevent unauthorised transactions in your account. Update your mobile
          numbers/email IDs with your stock brokers/depository participants.
          Receive information of your transactions directly from
          Exchange/Depositories on your mobile/email at the end of the day.
          Issued in the interest of investors. KYC is one time exercise while
          dealing in securities markets - once KYC is done through a SEBI
          registered intermediary (broker, DP, Mutual Fund etc.), you need not
          undergo the same process again when you approach another
          intermediary." Dear Investor, if you are subscribing to an IPO, there
          is no need to issue a cheque. Please write the Bank account number and
          sign the IPO application form to authorize your bank to make payment
          in case of allotment. In case of non allotment the funds will remain
          in your bank account. As a business we don't give stock tips, and have
          not authorized anyone to trade on behalf of others. If you find anyone
          claiming to be part of TradeFlow and offering such services, please
          <span className="blue">create a ticket here</span>.
        </p>
        <p>
          *Customers availing insurance advisory services offered by Ditto
          (Tacterial Consulting Private Limited{" "}
          <span aria-hidden="true">|</span> IRDAI Registered Corporate Agent
          (Composite) License No CA0738) will not have access to the exchange
          investor grievance redressal forum, SEBI SCORES/ODR, or arbitration
          mechanism for such products.
        </p>
        <p>
          Fixed deposit products offered on this platform are third-party
          products (TPP) and are not Exchange traded products. These are offered
          through Blostem Fintech Private Limited. TradeFlow Broking Limited
          (SEBI Registration No.: INZ000031633) is acting solely as a
          distributor for these products. Any disputes arising with respect to
          such distribution activity will not have access to SEBI SCORES/ODR,
          Exchange Investor Grievance Redressal Forum, or Arbitration mechanism.
          Fixed deposits are regulated by the Reserve Bank of India (RBI).
        </p>
      </div>
    </div>
  );
}

export default Footer;
