import React, { Component } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarToggler,
  Collapse,
  Nav,
  NavItem,
} from "reactstrap";
import { NavLink } from "react-router-dom";

class Header extends Component {
  constructor(props) {
    super(props);
    this.toggleNav = this.toggleNav.bind(this);
    this.state = { isNavOpen: false };
  }

  toggleNav() {
    this.setState({ isNavOpen: !this.state.isNavOpen });
  }

  render() {
    return (
      <React.Fragment>
        <Navbar dark expand="md" style={{ backgroundColor: "#5133a5" }}>
          <div className="container">
            <NavbarToggler onClick={this.toggleNav} />

            <Collapse isOpen={this.state.isNavOpen} navbar>
              <Nav navbar>
                <NavItem>
                  <img
                    src="/assets/images/logo.png"
                    alt="Logo"
                    className="nav-logo"
                    style={{ height: "30px", marginTop: "5px" }}
                  />
                </NavItem>
                <NavItem>
                  <NavLink className="nav-link" to="/home">
                    <span className="fa fa-home fa-lg"></span> Home
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink className="nav-link" to="/aboutus">
                    <span className="fa fa-info fa-lg"></span> About Us
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink className="nav-link" to="/menu">
                    <span className="fa fa-list fa-lg"></span> Menu
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink className="nav-link" to="/contactus">
                    <span className="fa fa-address-card fa-lg"></span> Contact
                    Us
                  </NavLink>
                </NavItem>
              </Nav>
              <div style={{ marginLeft: "auto" }}>
                <Nav className="ml-auto" navbar>
                  <NavItem>
                    <NavLink
                      className="btn btn-outline-secondary btn-sm"
                      to="/login"
                    >
                      <span className="fa fa-sign-in fa-lg"></span> Login
                    </NavLink>
                  </NavItem>
                </Nav>
              </div>
            </Collapse>
          </div>
        </Navbar>
        <div className="jumbotron">
          <div className="container">
            <div className="row row-header">
              <div className="col-12 col-sm-6"></div>
            </div>
          </div>
        </div>
      </React.Fragment>
    );
  }
}

export default Header;
