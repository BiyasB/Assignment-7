import React from "react";

function Footer(props) {
  return (
    <div
      className="footer"
      style={{
        backgroundColor: "#d1c5e8",
        padding: "40px 0 20px 0",
        color: "#000000",
      }}
    >
      <div className="container">
        <div className="row">
          {/* Links Section */}
          <div className="col-md-3">
            <h5
              style={{ color: "#333", marginBottom: "20px", fontWeight: "600" }}
            >
              Links
            </h5>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li style={{ marginBottom: "8px" }}>
                <a
                  href="/home"
                  style={{ color: "#4158deff", textDecoration: "none" }}
                >
                  Home
                </a>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <a
                  href="/aboutus"
                  style={{ color: "#4158deff", textDecoration: "none" }}
                >
                  About
                </a>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <a
                  href="/menu"
                  style={{ color: "#4158deff", textDecoration: "none" }}
                >
                  Menu
                </a>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <a
                  href="/contactus"
                  style={{ color: "#4158deff", textDecoration: "none" }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Address Section */}
          <div className="col-md-5">
            <h5 style={{ marginBottom: "20px", fontWeight: "600" }}>
              Our Address
            </h5>
            <div style={{ lineHeight: "1.6" }}>
              <div>121, Clear Water Bay Road</div>
              <div>Clear Water Bay, Kowloon</div>
              <div style={{ marginBottom: "8px" }}>HONG KONG</div>
              <div style={{ marginBottom: "4px" }}>
                <span style={{ marginRight: "8px" }}>📞</span>: +852 1234 5678
              </div>
              <div style={{ marginBottom: "4px" }}>
                <span style={{ marginRight: "8px" }}>📠</span>: +852 8765 4321
              </div>
              <div>
                <span style={{ marginRight: "8px" }}>✉️</span>:
                <a
                  href="mailto:confusion@food.net"
                  style={{
                    color: "#5C6BC0",
                    textDecoration: "none",
                    marginLeft: "4px",
                  }}
                >
                  confusion@food.net
                </a>
              </div>
            </div>
          </div>

          {/* Social Media Section */}
          <div
            className="col-md-4"
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "flex-start",
            }}
          >
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <a
                href="http://google.com/+"
                style={{
                  display: "inline-block",
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#DD4B39",
                  color: "white",
                  textAlign: "center",
                  lineHeight: "40px",
                  textDecoration: "none",
                  borderRadius: "4px",
                }}
              >
                G+
              </a>
              <a
                href="http://www.facebook.com/profile.php?id="
                style={{
                  display: "inline-block",
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#3B5998",
                  color: "white",
                  textAlign: "center",
                  lineHeight: "40px",
                  textDecoration: "none",
                  borderRadius: "4px",
                }}
              >
                f
              </a>
              <a
                href="http://www.linkedin.com/in/"
                style={{
                  display: "inline-block",
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#0077B5",
                  color: "white",
                  textAlign: "center",
                  lineHeight: "40px",
                  textDecoration: "none",
                  borderRadius: "4px",
                }}
              >
                in
              </a>
              <a
                href="http://twitter.com/"
                style={{
                  display: "inline-block",
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#1DA1F2",
                  color: "white",
                  textAlign: "center",
                  lineHeight: "40px",
                  textDecoration: "none",
                  borderRadius: "4px",
                }}
              >
                t
              </a>
              <a
                href="http://youtube.com/"
                style={{
                  display: "inline-block",
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#FF0000",
                  color: "white",
                  textAlign: "center",
                  lineHeight: "40px",
                  textDecoration: "none",
                  borderRadius: "4px",
                }}
              >
                ▶
              </a>
              <a
                href="mailto:confusion@food.net"
                style={{
                  display: "inline-block",
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#34495E",
                  color: "white",
                  textAlign: "center",
                  lineHeight: "40px",
                  textDecoration: "none",
                  borderRadius: "4px",
                }}
              >
                ✉
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div
          className="row"
          style={{
            marginTop: "10px",
          }}
        >
          <div className="col-12" style={{ textAlign: "center" }}>
            <p
              style={{
                color: "#000000ff",
                margin: 0,
                fontSize: "18px",
                fontWeight: "500",
              }}
            >
              © Copyright 2018 Ristorante Con Fusion
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
