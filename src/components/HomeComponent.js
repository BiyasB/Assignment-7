import React from "react";
import {
  Card,
  CardImg,
  CardText,
  CardBody,
  CardTitle,
  CardSubtitle,
} from "reactstrap";

function RenderCard({ item }) {
  return (
    <Card style={{ color: "#000000", fontWeight: "400" }}>
      <CardImg src={item.image} alt={item.name} />
      <CardBody>
        <CardTitle style={{ fontWeight: "600", fontSize: "20px" }}>
          {item.name}
        </CardTitle>
        {item.designation ? (
          <CardSubtitle style={{ fontWeight: "500", fontSize: "18px" }}>
            {item.designation}
          </CardSubtitle>
        ) : null}
        <CardText>{item.description}</CardText>
      </CardBody>
    </Card>
  );
}

function Home(props) {
  return (
    <div className="container">
      <div className="row align-items-start">
        <div className="col-10 col-md m-1">
          <RenderCard item={props.dish} />
        </div>
        <div className="col-10 col-md m-1">
          <RenderCard item={props.promotion} />
        </div>
        <div className="col-10 col-md m-1">
          <RenderCard item={props.leader} />
        </div>
      </div>
    </div>
  );
}

export default Home;
